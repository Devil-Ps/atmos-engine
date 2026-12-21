// Diffuse transport in the architectural shell. Scene units are metres.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <fstream>
#include <iostream>
struct V {
 double x,y,z;
 V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
 V operator*(V b)const{return {x*b.x,y*b.y,z*b.z};}
 V operator*(double k)const{return {x*k,y*k,z*k};}
 double dot(V b)const{return x*b.x+y*b.y+z*b.z;}
};
uint32_t rng=33291;
double uniform(){rng^=rng<<13; rng^=rng>>17; rng^=rng<<5; return (rng+.5)/4294967296.;}
V sphere(){
 double z=2*uniform()-1,a=6.283185307*uniform(),r=sqrt(1-z*z);
 return {r*cos(a),r*sin(a),z};
}
bool glazing(V p){
 double z=std::abs(std::fmod(p.z+18.,6.)-3.);
 double h=std::max(0.,p.y-5.9);
 return p.z>-18 && p.z<18 && p.y>2.1 && z*z+h*h<2.25*2.25;
}
// Sample a scalar RGB probe. Each path accumulates direct irradiance
// at successive Lambertian hits. The primary window is lit at runtime.
V trace(V p,V d){
 V throughput{1,1,1},sum{};
 const V sun{-1,.49,.55};
 for(int bounce=0;bounce<3;++bounce){
  double tx=((d.x>0?9:-9)-p.x)/d.x,ty=((d.y>0?9:0)-p.y)/d.y,tz=((d.z>0?18:-18)-p.z)/d.z;
  double t=std::min(tx,std::min(ty,tz));
  V n=t==tx?V{d.x>0?-1.:1.,0,0}:t==ty?V{0,d.y>0?-1.:1.,0}:V{0,0,d.z>0?-1.:1.};
  p=p+d*t;
  // Diffuse daylight from the six frosted skylights. Match the frame gaps.
  if(n.y==-1 && std::abs(p.x)<3.71 && std::abs(std::fmod(p.z+18.,6.)-3.)<2.85){
   if(bounce>0)sum=sum+throughput*V{.74,1.12,1.20};
   break;
  }
  if(n.x==1 && glazing(p)){
   if(bounce>0)sum=sum+throughput*V{1.7,2.05,2.25};
   break;
  }
  V rho=p.y<2.0 ? V{.105,.31,.30}:V{.62,.55,.43};
  if(n.y==1)rho=std::abs(p.x)<5.6 && std::abs(p.z)<14? V{.055,.26,.26}:V{.48,.42,.33};
  if(n.y==-1)rho={.37,.38,.35};
  throughput=throughput*rho;
  if(n.dot(sun)>0 && glazing(p+sun*(9+p.x)))
    sum=sum+throughput*V{4.9,3.6,2.15}*(n.dot(sun)*.8);
  p=p+n*.0001;
  d=n+sphere(); // cosine-weighted direction, no need to normalize
 }
 return sum;
}
int main(){
 constexpr int X=19,Y=10,Z=37,N=2048;
 std::ofstream out("public/midi.rgb",std::ios::binary);
 for(int z=0;z<Z;z++)for(int y=0;y<Y;y++)for(int x=0;x<X;x++){
  V p{(x-9)*.97,.25+y*8.5/9.,(z-18)*.985},s{};
  for(int i=0;i<N;i++)s=s+trace(p,sphere());
  for(double c:{s.x,s.y,s.z,0.})out.put(char(std::clamp(int(512*c/N+.5),0,255)));
 }
 return out.good()?0:1;
}
