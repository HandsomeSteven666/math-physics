"""Generate and independently check the finite refutations."""
import itertools, json, pathlib, subprocess, sys
root = pathlib.Path(__file__).resolve().parent
def partitions(n,m=3):
    if n == 0:
        yield ()
    for x in range(m,n+1):
        for q in partitions(n-x,x):
            yield (x,)+q
for n in (12,13):
    parts=list(partitions(n))
    assert len(parts)==(9 if n==12 else 10)
    for p in parts:
        tag='_'.join(map(str,reversed(p)))
        arg=tag.replace('_',',')
        if n==12: gen,stem='solve_cert.py','n12-'+tag
        elif p==(13,): gen,stem='solve_lex.py','lexn13-13'
        else: gen,stem='solve_lexgeneral.py','generaln13-'+tag
        subprocess.run([sys.executable,str(root/gen),str(n),arg,'cadical195','proof'],cwd=root,check=True)
        r=subprocess.run(['drat-trim',stem+'.cnf',stem+'.drat'],cwd=root,capture_output=True,text=True,check=True)
        assert 's VERIFIED' in r.stdout, stem
        print(stem,'VERIFIED',flush=True)
M=json.loads((root/'source-witness14.json').read_text())
assert len(M)==14 and all(len(r)==14 for r in M)
D=list(range(1,7))
assert all(sorted(x for x in r if x)==D for r in M)
assert all(sorted(M[i][j] for i in range(14) if M[i][j])==D for j in range(14))
count=0
for a,b in itertools.combinations(range(14),2):
    for c,d in itertools.combinations(range(14),2):
        x=[M[a][c],M[a][d],M[b][c],M[b][d]]
        if all(x):
            assert len(set(x))==4
            count+=1
assert count==150
print('Upper witness: all 150 four-cycles rainbow.')
