#!/usr/bin/env python3
"""Educational event study. Synthetic prices only. Python standard library.
Signal at session t close; entry at t+1 open; exit at t+5 close.
Not a portfolio simulation, investment strategy, or evidence of an edge.
"""
from pathlib import Path
from collections import defaultdict
from datetime import date, timedelta
import argparse, csv, math, random, statistics
BASE=Path(__file__).resolve().parent

def generate(path):
    rng=random.Random(20261129)
    days=[]; day=date(2024,1,2)
    while len(days)<150:
        if day.weekday()<5: days.append(day.isoformat())
        day+=timedelta(days=1)
    # Common shocks deliberately introduce cross-stock dependence; no promised signal.
    common=[rng.gauss(0,0.009) for _ in days]
    rows=[]
    for j in range(16):
        prev=60+j*7
        for i,d in enumerate(days):
            op=round(prev*math.exp(rng.gauss(0,.008)),2)
            cl=round(op*math.exp(common[i]+rng.gauss(.0002,.024)),2)
            hi=round(max(op,cl)*(1+abs(rng.gauss(.006,.007))),2)
            lo=round(min(op,cl)/(1+abs(rng.gauss(.006,.007))),2)
            vol=int(rng.uniform(40000,250000)*(1+7*abs(cl/op-1)))
            rows.append([d,f'SYN{j+1:02}',op,hi,lo,cl,vol]);prev=cl
    with path.open('w',newline='') as f:
        w=csv.writer(f);w.writerow(['date','symbol','open','high','low','close','volume']);w.writerows(sorted(rows))

def load(path):
    by=defaultdict(list);keys=set()
    with path.open(newline='') as f:
        for r in csv.DictReader(f):
            key=(r['symbol'],r['date']);date.fromisoformat(r['date'])
            if key in keys: raise ValueError(f'Duplicate key: {key}')
            keys.add(key)
            for k in ('open','high','low','close','volume'):r[k]=float(r[k])
            if any(not math.isfinite(r[k]) or r[k]<=0 for k in ('open','high','low','close')) or not math.isfinite(r['volume']) or r['volume']<0:raise ValueError(f'Invalid data: {key}')
            if r['high']<max(r['open'],r['close']) or r['low']>min(r['open'],r['close']):raise ValueError(f'Invalid range: {key}')
            by[r['symbol']].append(r)
    if not by: raise ValueError('Empty data')
    dates=sorted({r['date'] for rs in by.values() for r in rs})
    for symbol,rs in by.items():
        rs.sort(key=lambda r:r['date'])
        # This lab requires a complete synthetic common session calendar.
        if [r['date'] for r in rs]!=dates:raise ValueError(f'Missing/extra session for {symbol}')
    return by,dates

def run(path,threshold=.025,cost=.002,target=.03):
    by,dates=load(path)
    if len(dates)<30: raise ValueError('Need at least 30 sessions')
    boundary=dates[int(len(dates)*.7)]; records=[]; purged=0
    for sym,rs in by.items():
        for i in range(1,len(rs)-5):
            signal=rs[i];entry=rs[i+1];exit=rs[i+5]
            if signal['date']<boundary<=exit['date']:
                purged+=1;continue
            group='development' if signal['date']<boundary else 'holdout'
            daily=signal['close']/rs[i-1]['close']-1
            gross=exit['close']/entry['open']-1
            records.append((group,daily>threshold,gross,gross-cost))
    print(f'SYNTHETIC DATA ONLY | dates={len(dates)} symbols={len(by)} | first holdout signal date={boundary} | purged={purged}')
    print(f'Rule: daily close return > {threshold:.2%}; next open -> fifth-session close; gross target >= {target:.2%}; flat round-trip cost={cost:.2%}')
    print(f'{"Period":<14} {"Group":<12} {"N":>7} {"Gross hits":>12} {"Hit rate":>10} {"Mean net":>10}')
    for period in ('development','holdout'):
        for name,pred in [('all',None),('signal',True),('non-signal',False)]:
            xs=[x for x in records if x[0]==period and (pred is None or x[1]==pred)]
            if not xs: print(f'{period:<14} {name:<12} 0');continue
            hits=sum(x[2]>=target for x in xs)
            print(f'{period:<14} {name:<12} {len(xs):7d} {hits:12d} {hits/len(xs):10.2%} {statistics.mean(x[3] for x in xs):10.2%}')
    print('Gross target hit rate does not include costs; mean net subtracts flat cost. Overlapping rows are dependent; not independent trades or a portfolio return.')
    return records,boundary,purged
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--data',type=Path,default=BASE/'synthetic_prices.csv');p.add_argument('--threshold',type=float,default=.025);p.add_argument('--cost',type=float,default=.002);p.add_argument('--target',type=float,default=.03);p.add_argument('--generate',action='store_true');a=p.parse_args()
    if a.generate:generate(a.data)
    if not all(math.isfinite(x) for x in (a.threshold,a.cost,a.target)) or a.cost<0: p.error('Use finite values and nonnegative cost')
    run(a.data,a.threshold,a.cost,a.target)
