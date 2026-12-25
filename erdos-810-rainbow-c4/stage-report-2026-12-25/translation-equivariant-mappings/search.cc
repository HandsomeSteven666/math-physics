#include <bits/stdc++.h>
using namespace std;
int main(){
 mt19937 gen(361);
 for(int mode=0;mode<2;mode++)for(int n:{16,32,64,128,256,512}){
  auto add=[&](int a,int b){return mode?(a^b):(a+b)%n;};
  vector<pair<int,int>>best;int trials=n<=128?64:n<=256?32:16;
  vector<int>order(n*n);iota(order.begin(),order.end(),0);
  for(int run=0;run<trials;run++){
   shuffle(order.begin(),order.end(),gen);
   vector<unsigned char>A(n),B(n),D(n),bad(n),R(n*n);vector<pair<int,int>>S;
   for(int code:order){
    int a=code/n,b=code%n,d=add(a,b);
    if(A[a]||B[b]||D[d]||bad[d])continue;
    bool ok=true;
    for(auto [x,y]:S){int h=add(a,y),k=add(x,b);if((D[h]||h==d)&&(D[k]||k==d)){ok=false;break;}}
    if(!ok)continue;
    A[a]=B[b]=D[d]=1;
    for(int x=0;x<n;x++)if(R[d*n+x])bad[x]=1;
    for(auto [x,y]:S){
      int h=add(a,y),k=add(x,b);R[h*n+k]=R[k*n+h]=1;
      if(h==k)bad[h]=1;else{if(D[h])bad[k]=1;if(D[k])bad[h]=1;}
    }
    S.push_back({a,b});
   }
   if(S.size()>best.size())best=S;
  }
  cout<<mode<<" "<<n<<" "<<trials<<" "<<best.size()<<"\n";
  for(auto [a,b]:best)cout<<a<<" "<<b<<" ";cout<<"\n";
 }
}
