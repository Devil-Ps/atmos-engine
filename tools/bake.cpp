// Static diffuse light transport for Batch meshes. The host supplies all scene
// dimensions, emitters, sun direction and linear material colours.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <vector>
#include <string>

struct V {
  float x,y,z;
  float axis(int i) const { return i==0 ? x : (i==1 ? y:z); }
  V operator+(V b) const {return {x+b.x,y+b.y,z+b.z};}
  V operator-(V b) const {return {x-b.x,y-b.y,z-b.z};}
  V operator*(V b) const {return {x*b.x,y*b.y,z*b.z};}
  V operator*(float k) const {return {x*k,y*k,z*k};}
  float dot(V b) const {return x*b.x+y*b.y+z*b.z;}
  V cross(V b) const {return {y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
  V unit() const {return *this*(1.f/sqrtf(std::max(1e-16f,dot(*this))));}
};
V minv(V a,V b){return {std::min(a.x,b.x),std::min(a.y,b.y),std::min(a.z,b.z)};}
V maxv(V a,V b){return {std::max(a.x,b.x),std::max(a.y,b.y),std::max(a.z,b.z)};}
struct Face { V a,u,v,n,center,reflectance,emission; bool window; };
struct Node {
  V lo={1e10f,1e10f,1e10f}, hi={-1e10f,-1e10f,-1e10f};
  int left=-1,right=-1,begin,end;
  void add(V p){lo=minv(p,lo);hi=maxv(p,hi);}
};
std::vector<Face> faces;
std::vector<Node> tree;
int build(int a,int b){
  int id=tree.size();
  tree.emplace_back();
  Node box;
  box.begin=a; box.end=b;
  for(int i=a;i<b;++i){
    auto &f=faces[i]; box.add(f.a);box.add(f.a+f.u);box.add(f.a+f.v);
  }
  if(b-a>6){
    V size=box.hi-box.lo;
    int k=size.y>size.x?1:0;
    if(size.z>size.axis(k))k=2;
    int m=(a+b)/2;
    std::nth_element(faces.begin()+a,faces.begin()+m,faces.begin()+b,
      [k](const Face &f,const Face &g){return f.center.axis(k)<g.center.axis(k);});
    box.left=build(a,m);box.right=build(m,b);
  }
  tree[id]=box;
  return id;
}
float reciprocal(float x){return std::abs(x)>1e-9f?1.f/x:std::copysign(1e9f,x);}
int closest(V p,V d,float &t){
  int stack[64]={},count=1,hit=-1;
  V inv{reciprocal(d.x),reciprocal(d.y),reciprocal(d.z)};
  while(count){
    const Node &box=tree[stack[--count]];
    V a=(box.lo-p)*inv,b=(box.hi-p)*inv,l=minv(a,b),h=maxv(a,b);
    if(std::max(std::max(l.x,l.y),std::max(l.z,0.f))>
       std::min(std::min(h.x,h.y),std::min(h.z,t)))continue;
    if(box.left>=0){stack[count++]=box.left;stack[count++]=box.right;continue;}
    for(int i=box.begin;i<box.end;i++){
      const auto &f=faces[i];
      V u=d.cross(f.v),s=p-f.a;
      float det=f.u.dot(u);
      if(std::abs(det)<1e-9f)continue;
      float x=s.dot(u)/det;
      if(x<0||x>1)continue;
      V v=s.cross(f.u);
      float y=d.dot(v)/det;
      if(y<0||x+y>1)continue;
      float z=f.v.dot(v)/det;
      if(z>.0001f&&z<t){hit=i;t=z;}
    }
  }
  return hit;
}
uint32_t rng=33291;
float random01(){rng^=rng<<13;rng^=rng>>17;rng^=rng<<5;return (rng+.5)/4294967296.;}
V sphere(float z,float a){
  float r=sqrtf(std::max(0.f,1-z*z));
  return {r*cosf(a),z,r*sinf(a)};
}
V trace(V p,V d,V sun,V power,V sky,int bounces){
  V weight{1,1,1},sum{};
  for(int i=0;i<=bounces;i++){
    float t=1e9f;
    int id=closest(p,d,t);
    if(id<0){if(i)sum=sum+weight*sky;break;}
    const Face &f=faces[id];
    if(f.emission.dot(f.emission)>0){
      if(i||!f.window)sum=sum+weight*f.emission;
      break;
    }
    if(i==bounces)break;
    V n=f.n.dot(d)>0?f.n*(-1):f.n;
    p=p+d*t+n*.001f;
    weight=weight*f.reflectance;
    float nl=n.dot(sun);
    if(nl>0 && power.dot(power)>0){
      float distance=1e9f;
      int blocker=closest(p,sun,distance);
      if(blocker<0||faces[blocker].window)sum=sum+weight*power*nl;
    }
    d=(n+sphere(2*random01()-1,6.2831853f*random01())).unit();
  }
  return sum;
}
struct Input {V a,b,c,albedo,emission; float window;};
static_assert(sizeof(Input)==64);
struct Sample {V rgb,moment;};
void emit(float x){std::cout.put(static_cast<char>(std::clamp(int(x*255+.5f),0,255)));}
// Probe direction uses +Z at longitude zero. Unfiltered radiance is in
// linear scene units, stored as sqrt(L/6) for mip generation at load.
void capture(int width,int height,V center,V sun,V power,V sky){
  constexpr float pi=3.14159265359f;
  for(int y=0;y<height;y++)for(int x=0;x<width;x++){
    V sum{};
    for(float u:{.25f,.75f})for(float v:{.25f,.75f}){
      float a=((x+u)/width-.5f)*2*pi,b=((y+v)/height-.5f)*pi;
      V d{cosf(b)*sinf(a),sinf(b),cosf(b)*cosf(a)};
      float t=1e6f;
      int id=closest(center,d,t);
      if(id<0){
        float horizon=powf(1-std::max(d.y,0.f),3);
        sum=sum+V{.32f,.57f,.94f}+V{1.68f,1.3f,.86f}*horizon;
        continue;
      }
      const auto &f=faces[id];
      V n=f.n.dot(d)<0?f.n:f.n*(-1);
      float light=std::max(0.f,n.dot(sun)),distance=1e6f;
      if(light>0&&closest(center+d*t+n*.006f,sun,distance)>=0)light=0;
      sum=sum+f.emission+f.reflectance*(sky*(.78f+.37f*n.y)+power*light);
    }
    for(float value:{sum.x,sum.y,sum.z})emit(sqrtf(value/24));
  }
}
// Top-down visibility for horizontal surfaces up to 20 cm above grade.
// Cosine weighted near-field occlusion is baked once, independent of view.
void pavement(int width,int height,V extent,int rays){
  for(int y=0;y<height;y++)for(int x=0;x<width;x++){
    V p{((x+.5f)/width-.5f)*extent.x,.214f,((y+.5f)/height-.5f)*extent.z};
    float ground=.31f;
    if(closest(p,{0,-1,0},ground)<0){emit(1);continue;}
    p.y+=.021f-ground;
    float occ=0,base=random01()*6.2831853f;
    for(int j=0;j<rays;j++){
      V d=sphere(sqrtf((j+.5f)/rays),base+j*2.39996323f);
      float t=2.7f;
      if(closest(p,d,t)>=0)occ+=(1-t/2.7f)*(1-t/2.7f);
    }
    emit(std::max(.08f,1-1.42f*occ/rays));
  }
}

int main(int argc,char **argv){
  if(argc!=21&&argc!=22)return 1;
  int nx=atoi(argv[1]),ny=atoi(argv[2]),nz=atoi(argv[3]),rays=atoi(argv[4]),bounces=atoi(argv[5]);
  auto vec=[&](int i){return V{std::stof(argv[i]),std::stof(argv[i+1]),std::stof(argv[i+2])};};
  V center=vec(6),extent=vec(9),sun=vec(12).unit(),power=vec(15),sky=vec(18);
  Input f;
  while(std::cin.read(reinterpret_cast<char*>(&f),sizeof(f))){
    V u=f.b-f.a,v=f.c-f.a,n=u.cross(v);
    if(n.dot(n)>1e-14f)faces.push_back({f.a,u,v,n.unit(),(f.a+f.b+f.c)*(1.f/3),
      minv(f.albedo,{.9,.9,.9}),f.emission,f.window>0});
  }
  if(faces.empty()||std::cin.gcount()!=0||nx<1||ny<1||nz<1||rays<1)return 2;
  build(0,faces.size());
  if(argc==22){
    std::string mode=argv[21];
    if(mode=="radiance")capture(nx,ny,center,sun,power,sky);
    else if(mode=="contact")pavement(nx,ny,extent,rays);
    else return 3;
    return std::cout.good()?0:1;
  }
  std::vector<Sample> samples(nx*ny*nz);
  for(int z=0;z<nz;z++)for(int y=0;y<ny;y++)for(int x=0;x<nx;x++){
    V p=center+extent*V{(x+.5f)/nx-.5f,(y+.5f)/ny-.5f,(z+.5f)/nz-.5f};
    auto &s=samples[x+nx*(y+ny*z)];
    float angle=random01()*6.2831853f;
    for(int k=0;k<rays;k++){
      V d=sphere(1-(2.f*k+1)/rays,angle+k*2.39996323f);
      V color=trace(p,d,sun,power,sky,bounces)*(1.f/rays);
      s.rgb=s.rgb+color;
      s.moment=s.moment+d*color.dot({.2126,.7152,.0722});
    }
  }
  // RGB mean + first directional moment of luminance, encoded independently.
  for(auto &s:samples){emit(s.rgb.x*2);emit(s.rgb.y*2);emit(s.rgb.z*2);emit(1);}
  for(auto &s:samples){
    V v=s.moment*(.5f/std::max(.012f,s.rgb.dot({.2126,.7152,.0722})));
    emit(.5f+v.x);emit(.5f+v.y);emit(.5f+v.z);emit(1);
  }
  return std::cout.good()?0:1;
}
