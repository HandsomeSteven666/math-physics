#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N,M; if(!(cin>>N>>M))return 1;
 vector<vector<pair<int,int>>> D(N),C(M); 
 for(int k=0;k<M;k++){
  map<int,int> a;
  for(int j=0;j<8;j++){int x;cin>>x;a[x]^=(j<4?1:2);}
  for(auto [x,z]:a)if(z){C[k].push_back({x,z});D[x].push_back({k,z});}
 }
 mt19937 rng(358);int best=M;vector<int>ans(N);
 for(int run=0;run<6;run++){
  vector<int>x(N),v(M),where(M,-1),B;for(auto&z:x)z=rng()&1;
  auto add=[&](int k){where[k]=B.size();B.push_back(k);};
  auto del=[&](int k){int i=where[k];int z=B.back();B[i]=z;where[z]=i;B.pop_back();where[k]=-1;};
  for(int k=0;k<M;k++){for(auto [j,z]:C[k])if(x[j])v[k]^=z;if(!v[k])add(k);}
  for(int it=0;it<=180000;it++){
   if((int)B.size()<best){best=B.size();ans=x;}
   if(B.empty()){for(int z:x)cout<<z;cout<<"\n0\n";return 0;}
   if(it==180000)break;
   int k=B[rng()%B.size()],b=INT_MAX,jj=-1; vector<int> js;
   for(auto [j,z]:C[k]){int count=0;for(auto [l,t]:D[j])count+=(int)((v[l]^t)==0)-(int)(v[l]==0);
    if(count<b){b=count;js={j};}else if(count==b)js.push_back(j);
   }
   if(rng()%100<8)jj=C[k][rng()%C[k].size()].first;else jj=js[rng()%js.size()];
   x[jj]^=1;for(auto [l,t]:D[jj]){int old=v[l];v[l]^=t;if(old==0&&v[l]!=0)del(l);else if(old!=0&&v[l]==0)add(l);}
  }
 }
 for(int z:ans)cout<<z;cout<<"\n"<<best<<"\n";
}
