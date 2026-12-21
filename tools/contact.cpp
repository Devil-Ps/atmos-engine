// Static ambient visibility in a regular grid. Read indexed-triangle positions
// expanded to XYZ triples (metres) on stdin. The occupancy grid is twice as fine
// as the output field. Samples run in concentric shells out to one metre.
#include <algorithm>
#include <array>
#include <cmath>
#include <iostream>
#include <vector>

namespace {
constexpr int X=256, Y=128, Z=512;
constexpr float units=X/18.f;
struct V {
 float x,y,z;
 V operator+(V q)const{return {x+q.x,y+q.y,z+q.z};}
 V operator-(V q)const{return {x-q.x,y-q.y,z-q.z};}
 V operator*(float a)const{return {x*a,y*a,z*a};}
 float length()const{return std::sqrt(x*x+y*y+z*z);}
};
static_assert(sizeof(V)==12);
std::vector<unsigned char> occupied(X*Y*Z);
int indexOf(int x,int y,int z){return x+X*(y+Y*z);}

void raster(V a,V b,V c){
 const V u=b-a,v=c-a;
 const int nu=std::max(1,int(std::ceil(1.7f*u.length())));
 const int nv=std::max(1,int(std::ceil(1.7f*v.length())));
 for(int i=0;i<=nu;++i)
  for(int j=0;j*nu<=nv*(nu-i);++j){
   V p=a+u*(float(i)/nu)+v*(float(j)/nv);
   if(p.x>=0&&p.y>=0&&p.z>=0&&p.x<X&&p.y<Y&&p.z<Z)
     occupied[indexOf(int(p.x),int(p.y),int(p.z))]=1;
  }
}
struct Step{int x,y,z;float weight;};
constexpr int rays=72,reach=14;
std::array<std::array<Step,reach>,rays> offsets;
// Full-sphere visibility, with higher weight for nearby surfaces.
void directions(){
 for(int i=0;i<rays;++i){
  float a=i*2.39996323f, y=1-(2.f*i+1)/rays, r=std::sqrt(1-y*y);
  for(int j=0;j<reach;++j){
   float d=j+.75f;
   offsets[i][j]={int(std::floor(d*r*std::cos(a))),int(std::floor(d*y)),
     int(std::floor(d*r*std::sin(a))), (1-j/float(reach))*(1-j/float(reach))};
  }
 }
}
float obscurance(int x,int y,int z){
 float total=0;
 for(auto& ray:offsets){
  for(auto s:ray){
   int i=x+s.x,j=y+s.y,k=z+s.z;
   if(i<0||j<0||k<0||i>=X||j>=Y||k>=Z||occupied[indexOf(i,j,k)]){
    total+=s.weight;
    break;
   }
  }
 }
 return total/rays;
}
}
int main(){
 V points[3];
 int triangles=0;
 while(std::cin.read(reinterpret_cast<char*>(points),sizeof(points))){
  for(auto& p:points)p=(p+V{9,0,18})*units;
  raster(points[0],points[1],points[2]);
  ++triangles;
 }
 if(!triangles||!std::cin.eof()||std::cin.gcount()!=0)return 1;
 directions();
 for(int z=1;z<Z;z+=2)for(int y=1;y<Y;y+=2)for(int x=1;x<X;x+=2){
  int occ=std::clamp(int(std::round(obscurance(x,y,z)*63)),0,63);
  std::cout.put(static_cast<char>(255-4*occ));
 }
 return std::cout.good()?0:1;
}
