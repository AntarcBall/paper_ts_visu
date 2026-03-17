const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./mermaid.core-zaYsGAAi.js","./preload-helper-PPVm8Dsz.js"])))=>i.map(i=>d[i]);
import{_ as T}from"./preload-helper-PPVm8Dsz.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function i(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=i(s);fetch(s.href,r)}})();const g={forecasting:"장기 예측",zeroShot:"제로샷 전이",classification:"분류/결측 복원",crossDomain:"크로스 도메인 일반화"},b={forecasting:"GPT4TS는 과거 시계열을 프롬프트처럼 사용해 미래 구간을 생성합니다. 확산 복원 과정이 긴 horizon 예측에서 안정적인 샘플링 직관을 제공합니다.",zeroShot:"사전학습만으로도 새로운 분포와 태스크에 적응하려는 것이 핵심입니다. 논문은 zero-shot 및 cross-domain 설정에서 기존 LLM 기반 접근보다 강한 전이를 보여줍니다.",classification:"기초 생성 모델을 바탕으로 분류와 결측 복원까지 확장합니다. 즉, 예측 하나에 묶이지 않고 여러 태스크를 하나의 generative paradigm 안에서 다루려는 시도입니다.",crossDomain:"작은 단일 데이터셋 실험을 넘어, 다분포·다도메인 학습에서 얼마나 견고한지를 보여주는 것이 논문의 주요 메시지입니다."},f={forecasting:["문제 설정: history → future generation","기반 아이디어: diffusion reverse process","강점: 긴 horizon에서도 안정적 생성 직관"],zeroShot:["논문 주장: zero-shot transfer capability","LLM 기반 baseline 대비 평균 15% 우위 보고","파라미터는 LLM baseline의 약 1/9.4"],classification:["기초 모델을 classification / imputation에도 적용","fine-tuning 시 structure-aware gating 사용","한 모델 패러다임으로 여러 태스크를 연결"],crossDomain:["multi-distribution pretraining 강조","small single-domain setting의 한계를 비판","generalization과 unification을 핵심 평가 축으로 사용"]},L=[{label:"Figure 1",title:"Pretrained diffusion + zero-shot forecasting",caption:"캡션: “Illustration of the pretrained diffusion model and zero-shot forecasting.”",source:"Source: Figure 1 · paper page 6",bullets:["과거 구간을 프롬프트처럼 고정하고 미래 구간만 생성 대상으로 둡니다.","forward diffusion으로 노이즈를 추가한 뒤 reverse process로 미래 시퀀스를 복원합니다.","논문은 이 구성을 zero-shot forecasting 직관의 핵심 그림으로 제시합니다."]},{label:"Figure 2",title:"Structure-aware gating SFT",caption:"캡션: “The framework of diffusion model and structure-aware gating SFT strategy.”",source:"Source: Figure 2 · paper pages 6–7",bullets:["trend / seasonality / residual encoder가 각각 구조 정보를 추출합니다.","이 구조 정보가 gating으로 diffusion backbone의 layer-wise activation을 조절합니다.","사전학습 foundation model 위에 task-specific 구조를 주입하는 역할을 합니다."]}],C=[["Cross-Domain Application","ETT 4 subsets + Electricity + Weather + Exchange","96","96~720"],["Long-Term Forecasting","ETT 4 subsets + Electricity + Weather + Traffic","512","96~720"],["Short-Term Forecasting","Electricity + Solar + Traffic + Taxi + Wikipedia","48~168","24~30"],["Zero-Shot Learning","ETT 4 subsets","512","96~720"]],M=[["Table 4 · Solar (MSE)","TimeGrad 9.9e2","LDT 7.7e2","GPD4TSPT 4.1e2"],["Table 4 · Electricity (MSE)","SSSD 2.3e5","LDT 1.6e5","GPD4TSPT 1.4e5"],["Table 4 · Traffic (MSE)","D3 VAE 4.5e-4","LDT 4.1e-4","GPD4TSPT 3.3e-4"],["Table 5 · ETTh1→ETTh2 Avg","TimeLLM 0.353 / 0.387","GPT4TS 0.406 / 0.422","Ours 0.303 / 0.368"]],c={abstract:{label:"Abstract",source:"Abstract · paper page 1",claim:"GPT4TS는 generalization, unification, zero-shot transfer를 강조하며 cross-domain·zero-shot·long-term forecasting에서 강점을 주장합니다.",why:"논문 전체의 성능 주장과 문제의식을 가장 압축적으로 보여주는 출발점입니다.",excerpt:"“outperforms LLM-based baselines by an average of 15% while using only 1 / 9.4 of their parameter count.”"},figure1:{label:"Figure 1",source:"Figure 1 · paper page 6",claim:"과거 구간을 prompt처럼 두고 미래를 reverse diffusion으로 생성하는 zero-shot forecasting 흐름을 시각화합니다.",why:"“forecasting as generation”이라는 핵심 전환을 이해하는 데 가장 중요합니다.",excerpt:"“Illustration of the pretrained diffusion model and zero-shot forecasting.”"},figure2:{label:"Figure 2",source:"Figure 2 · paper pages 6–7",claim:"trend, seasonality, residual encoder를 gating에 주입해 pretrained diffusion backbone을 task-aware하게 조절합니다.",why:"pretraining의 범용성 위에 SFT의 구조적 보강이 어떻게 올라가는지 설명합니다.",excerpt:"“The framework of diffusion model and structure-aware gating SFT strategy.”"},table2:{label:"Table 2",source:"Table 2 · paper page 12",claim:"Cross-domain, long-term, short-term, zero-shot task별 benchmark setting과 history/future length를 정리합니다.",why:"논문이 어떤 평가 프레임에서 주장하는지 읽게 해 주는 실험 설계의 지도입니다.",excerpt:"Cross-Domain Application / Long-Term Forecasting / Short-Term Forecasting / Zero-Shot Learning"},table5:{label:"Table 5",source:"Table 5 · paper page 14",claim:"ETT zero-shot 전이에서 Ours가 여러 baseline 대비 더 낮은 error를 보이는 대표 사례를 제시합니다.",why:"단순 forecasting 성능보다 transfer capability를 증명하는 핵심 근거입니다.",excerpt:"ETTh1 → ETTh2 Avg: Ours 0.303 / 0.368 vs TimeLLM 0.353 / 0.387"}},d={crossDomain:{label:"Cross-domain",title:"Cross-domain application lens",stat:"7 datasets joint pretraining",summary:"단일 분포에 맞춘 모델이 아니라 여러 데이터셋을 함께 학습시키는 설정입니다. 논문의 generalization/unification 주장을 가장 직접적으로 보여줍니다."},longTerm:{label:"Long-term",title:"Long-term forecasting lens",stat:"History 512 / Future 96~720",summary:"긴 예측 구간에서 diffusion pretraining의 안정성과 structure-aware SFT의 보강 효과를 함께 보는 관점입니다."},shortTerm:{label:"Short-term",title:"Short-term forecasting lens",stat:"Solar · Electricity · Traffic · Taxi · Wikipedia",summary:"Table 4는 기존 diffusion 계열보다 더 낮은 MSE를 보인 사례를 보여주며, modeling superiority 메시지를 압축합니다."},zeroShot:{label:"Zero-shot",title:"Zero-shot transfer lens",stat:"ETTh1→ETTh2 Avg 0.303 / 0.368",summary:"새로운 데이터셋으로 넘어갈 때 매핑 자체보다 underlying patterns를 배우는 generative prior가 강하게 작동한다는 주장을 보여줍니다."}},p=[{id:"ts-basics",label:"1. Signal",group:"기초",title:"시계열 기본: 패턴과 노이즈",summary:"시계열은 시간 순서, 추세, 계절성, 잡음이 함께 섞인 데이터입니다. GPT4TS는 이 복합 구조를 생성적으로 다루려 합니다.",source:"Introduction · paper pages 1–2",controlLabel:"Noise ratio",unit:"%",min:0,max:100,step:1,default:32,sweetSpot:28,scoreLabel:"Pattern clarity",notes:{beginner:"노이즈가 낮을수록 초보자는 패턴을 더 쉽게 볼 수 있습니다.",theory:"추세/계절성과 잔차를 분리해서 보는 것이 모델 설계의 출발점입니다.",application:"실전에서는 노이즈가 높아도 견디는 representation이 중요합니다."},takeaways:["추세와 계절성을 먼저 본다","잔차는 별도 신호로 해석한다"]},{id:"domain-shift",label:"2. Shift",group:"기초",title:"도메인 시프트와 일반화",summary:"논문은 작은 단일 도메인 실험이 실제 일반화 문제를 가린다고 지적합니다.",source:"Introduction · paper pages 1–2",controlLabel:"Domain gap",unit:"%",min:0,max:100,step:1,default:55,sweetSpot:65,scoreLabel:"Generalization pressure",notes:{beginner:"도메인 차이가 커질수록 기존 end-to-end 모델은 흔들리기 쉽습니다.",theory:"generalization은 분포 이동에 대한 robustness 문제로 읽을 수 있습니다.",application:"다양한 데이터셋으로 사전학습하는 이유가 여기서 드러납니다."},takeaways:["단일 데이터셋 성능과 일반화는 다르다","cross-domain setup이 중요하다"]},{id:"forward-diffusion",label:"3. Forward",group:"이론",title:"Forward diffusion 직관",summary:"forward diffusion은 원 데이터에 점진적으로 가우시안 노이즈를 추가해 구조를 흐리게 만듭니다.",source:"Methodology §3.1 · paper page 6",controlLabel:"Noise step",unit:"",min:1,max:100,step:1,default:40,sweetSpot:50,scoreLabel:"Corruption depth",notes:{beginner:"노이즈 단계가 올라갈수록 원래 패턴은 덜 보입니다.",theory:"q(Xt|Xt-1)는 Markov chain으로 정의되는 가우시안 전이입니다.",application:"적절한 스케줄 설계가 reverse 복원 난이도를 결정합니다."},takeaways:["forward는 파괴 단계","reverse는 그 파괴를 거꾸로 푸는 단계"]},{id:"reverse-diffusion",label:"4. Reverse",group:"이론",title:"Reverse diffusion 복원",summary:"reverse diffusion은 노이즈 상태에서 데이터 분포를 향해 되돌아가는 복원 과정입니다.",source:"Methodology §3.1 · paper page 6",controlLabel:"Restoration confidence",unit:"%",min:0,max:100,step:1,default:62,sweetSpot:70,scoreLabel:"Reconstruction confidence",notes:{beginner:"복원 confidence가 높을수록 미래 시퀀스를 더 안정적으로 생성한다고 볼 수 있습니다.",theory:"pθ(Xt-1|Xt)의 평균을 신경망이 예측하는 것이 핵심입니다.",application:"forecasting에서는 미래 구간 복원 품질로 해석할 수 있습니다."},takeaways:["복원은 확률적 추론이다","forecast도 생성 문제로 볼 수 있다"]},{id:"objective",label:"5. Objective",group:"이론",title:"ELBO와 simplified objective",summary:"논문은 ELBO 기반 DDPM 배경 위에서 실제 학습엔 단순화된 objective를 사용합니다.",source:"Methodology §3.1–3.2 · paper pages 6–7",controlLabel:"Objective emphasis",unit:"%",min:0,max:100,step:1,default:58,sweetSpot:55,scoreLabel:"Optimization stability",notes:{beginner:"학습은 “얼마나 잘 복원하느냐”를 더 쉽게 계산 가능한 형태로 바꿔 진행합니다.",theory:"ELBO를 직접 최적화하는 대신 noise/data prediction objective로 치환합니다.",application:"안정적인 사전학습을 위해 objective 단순화가 중요합니다."},takeaways:["이론적 기반은 ELBO","실전 학습은 단순 objective가 유리"]},{id:"channel-independence",label:"6. Channel",group:"기법",title:"Channel-wise independence",summary:"논문은 feature dimension을 독립적으로 모델링하면서 shared-parameter network를 사용합니다.",source:"Methodology §3.2 · paper page 7",controlLabel:"Shared-parameter ratio",unit:"%",min:0,max:100,step:1,default:74,sweetSpot:72,scoreLabel:"Training stability",notes:{beginner:"채널을 나눠 생각하면 길이와 feature 수가 달라도 다루기 쉬워집니다.",theory:"시간축 diffusion만 적용하고 feature 축은 공유 파라미터로 처리합니다.",application:"다양한 길이·차원의 데이터로 pretraining하기 쉬워집니다."},takeaways:["시간축 중심 diffusion","다양한 데이터 형태 대응"]},{id:"prompt-forecasting",label:"7. Prompt",group:"기법",title:"Prompt forecasting",summary:"역사 구간을 prompt처럼 고정하고 미래 구간만 생성하도록 안내하는 방식입니다.",source:"Figure 1 / Algorithm 2 · paper pages 6–7",controlLabel:"Prompt anchor strength",unit:"%",min:0,max:100,step:1,default:66,sweetSpot:68,scoreLabel:"Forecast anchoring",notes:{beginner:"과거가 강한 앵커가 되면 미래 생성이 흔들리지 않습니다.",theory:"history를 조건으로 두고 reverse process에서 future를 복원합니다.",application:"zero-shot forecasting의 핵심 동작을 이해하는 랩입니다."},takeaways:["history는 prompt 역할","future는 생성 대상"]},{id:"zero-shot",label:"8. Zero-shot",group:"기법",title:"Zero-shot transfer",summary:"데이터셋 A에서 학습한 모델을 데이터셋 B에 바로 쓰는 전이 상황을 다룹니다.",source:"§4.4 / Table 5 · paper page 14",controlLabel:"Transfer gap",unit:"%",min:0,max:100,step:1,default:47,sweetSpot:52,scoreLabel:"Transfer resilience",notes:{beginner:"전이 간격이 커질수록 mapping 기반 모델은 흔들릴 수 있습니다.",theory:"생성 prior가 구조적 패턴을 배운다는 점이 전이의 근거가 됩니다.",application:"Table 5는 이 가설을 가장 직접적으로 보여주는 결과입니다."},takeaways:["전이는 구조 학습의 시험대","prior가 강하면 transfer가 강해진다"]},{id:"cross-domain",label:"9. Cross-domain",group:"기법",title:"Cross-domain joint pretraining",summary:"여러 데이터셋을 함께 학습시켜 unified foundation model을 노립니다.",source:"§4.2 / Table 1 · paper pages 12–13",controlLabel:"Dataset diversity",unit:"%",min:0,max:100,step:1,default:78,sweetSpot:80,scoreLabel:"Unification power",notes:{beginner:"다양한 분포를 한 모델로 배워야 진짜 일반화가 보입니다.",theory:"cross-domain setup은 representation breadth를 평가합니다.",application:"foundation model 패러다임을 시간 시계열에 옮기는 핵심 실험입니다."},takeaways:["다양성이 representation을 키운다","unified model이 목표다"]},{id:"decomposition",label:"10. Decomp",group:"기법",title:"Trend / seasonality / residual 분해",summary:"SFT 단계에서 구조 인식 강화를 위해 시계열을 세 성분으로 나눠 봅니다.",source:"Figure 2 · paper pages 6–7",controlLabel:"Decomposition clarity",unit:"%",min:0,max:100,step:1,default:64,sweetSpot:60,scoreLabel:"Structure visibility",notes:{beginner:"세 성분을 나눠 보면 모델이 무엇을 보강하는지 이해하기 쉽습니다.",theory:"구조를 분리해서 encoder에 넣으면 layer modulation이 더 의미를 가집니다.",application:"분해가 잘 될수록 gating SFT의 해석 가능성이 올라갑니다."},takeaways:["구조 분해는 해석성을 높인다","SFT의 입력 신호가 된다"]},{id:"gating",label:"11. Gating",group:"기법",title:"Structure-aware gating SFT",summary:"구조 정보가 diffusion backbone의 activation을 조절해 downstream 성능을 보강합니다.",source:"Figure 2 / Methodology · paper pages 6–7",controlLabel:"Gate strength",unit:"%",min:0,max:100,step:1,default:58,sweetSpot:62,scoreLabel:"Task specialization",notes:{beginner:"gating은 pretrained model에 task-specific 힌트를 주는 장치입니다.",theory:"layer-wise modulation이 backbone을 완전히 바꾸지 않고도 적응을 돕습니다.",application:"사전학습의 범용성과 fine-tuning의 적합성을 연결합니다."},takeaways:["범용성 + 적합성 연결","SFT의 핵심 메커니즘"]},{id:"benchmark-design",label:"12. Bench",group:"평가",title:"Benchmark 설계 읽기",summary:"Table 2는 태스크별 history/future length와 데이터셋 구성을 정리합니다.",source:"Table 2 · paper page 12",controlLabel:"Evaluation strictness",unit:"%",min:0,max:100,step:1,default:63,sweetSpot:70,scoreLabel:"Benchmark rigor",notes:{beginner:"평가 설정이 어려울수록 모델의 진짜 실력이 더 잘 드러납니다.",theory:"history length와 horizon 길이는 task difficulty를 바꿉니다.",application:"논문의 주장을 읽을 때 설정표를 먼저 보는 습관이 중요합니다."},takeaways:["결과표보다 설정표를 먼저 본다","history/horizon이 난도를 바꾼다"]},{id:"long-term",label:"13. Long-term",group:"평가",title:"Long-term forecasting",summary:"긴 horizon 예측은 복원 안정성과 구조적 보강의 효과를 시험하는 대표 태스크입니다.",source:"§4.3 / Table 3 · paper pages 13–14",controlLabel:"Forecast horizon",unit:"",min:96,max:720,step:24,default:336,sweetSpot:336,scoreLabel:"Long-horizon stability",notes:{beginner:"예측 길이가 길어질수록 보통 더 어려워집니다.",theory:"오차 누적과 분포 불확실성이 동시에 커집니다.",application:"GPT4TS는 긴 horizon에서도 diffusion 기반 안정성을 강조합니다."},takeaways:["긴 horizon은 더 어렵다","stability가 큰 차이를 만든다"]},{id:"short-term",label:"14. Short-term",group:"평가",title:"Short-term forecasting",summary:"짧은 horizon에서는 diffusion 계열 간 modeling superiority를 비교하기 쉽습니다.",source:"§4.3 / Table 4 · paper page 14",controlLabel:"Sampling efficiency",unit:"%",min:0,max:100,step:1,default:72,sweetSpot:74,scoreLabel:"Short-term precision",notes:{beginner:"짧은 예측은 작은 패턴 차이도 성능에 크게 보입니다.",theory:"복원 과정의 세밀함이 MSE 차이로 드러납니다.",application:"Table 4는 diffusion family 내부 비교를 이해하게 해 줍니다."},takeaways:["짧은 horizon은 세밀한 비교에 유리","family 내부 비교가 중요"]},{id:"multi-task",label:"15. Unified",group:"종합",title:"Unified generative paradigm",summary:"예측, 분류, 결측 복원, zero-shot transfer를 하나의 생성 패러다임으로 묶는 것이 논문의 가장 큰 메시지입니다.",source:"Abstract / Method / Results · paper pages 1, 6–14",controlLabel:"Task breadth",unit:"%",min:0,max:100,step:1,default:80,sweetSpot:82,scoreLabel:"Paradigm coherence",notes:{beginner:"논문은 “하나의 모델이 여러 일을 한다”는 그림을 보여주려 합니다.",theory:"foundation pretraining + task-aware adaptation이라는 공통 틀을 제안합니다.",application:"이 종합 랩은 논문 전체를 하나의 패러다임 변화로 읽게 합니다."},takeaways:["핵심은 하나의 패러다임","여러 태스크를 한 틀로 묶는다"]}],F={"ts-basics":{core:"핵심 개념: 시계열은 추세·계절성·잔차가 섞인 구조적 신호다.",pitfall:"흔한 오해: 노이즈가 크면 “패턴이 없다”고 단정하는 것.",checkpointQ:"왜 residual을 별도 신호로 보는 것이 중요한가?",checkpointA:"추세/계절성으로 설명되지 않는 변동을 분리해야 모델이 구조와 잡음을 다르게 다룰 수 있기 때문입니다."},"domain-shift":{core:"핵심 개념: 일반화는 본 적 없는 분포 변화까지 견디는 능력이다.",pitfall:"흔한 오해: 단일 벤치마크 성능이 높으면 실제 전이도 강하다고 믿는 것.",checkpointQ:"논문이 cross-domain setup을 강조하는 이유는?",checkpointA:"작은 단일 분포 실험만으로는 foundation-style 일반화 능력을 제대로 검증할 수 없기 때문입니다."},"forward-diffusion":{core:"핵심 개념: forward diffusion은 점진적 손상 과정이다.",pitfall:"흔한 오해: 노이즈 추가는 단순 데이터 augmentation이라고만 보는 것.",checkpointQ:"forward diffusion이 reverse 복원과 짝을 이루는 이유는?",checkpointA:"학습 시 데이터가 어떻게 손상되는지를 정의해야 역방향에서 무엇을 복원해야 하는지가 명확해지기 때문입니다."},"reverse-diffusion":{core:"핵심 개념: reverse diffusion은 확률적 복원/생성 과정이다.",pitfall:"흔한 오해: reverse step이 단일 deterministic 복원이라고 보는 것.",checkpointQ:"forecasting을 reverse diffusion으로 보는 장점은?",checkpointA:"미래 구간을 하나의 점추정이 아니라 분포적 생성 문제로 해석할 수 있어 더 유연한 추론 프레임을 제공합니다."},objective:{core:"핵심 개념: 이론적 기반은 ELBO, 실전 학습은 simplified objective.",pitfall:"흔한 오해: 단순 objective를 쓰면 이론과 완전히 단절된다고 보는 것.",checkpointQ:"왜 simplified objective가 유용한가?",checkpointA:"최적화를 더 안정적이고 실용적으로 만들면서도 DDPM의 확률적 해석과 연결되기 때문입니다."},"channel-independence":{core:"핵심 개념: 시간축 diffusion + feature축 shared parameterization.",pitfall:"흔한 오해: 모든 채널 상호작용을 직접 섞어야만 강력한 모델이 된다고 보는 것.",checkpointQ:"channel-wise independence 전략의 실용적 장점은?",checkpointA:"서로 다른 길이·차원 데이터에 더 쉽게 대응하고 pretraining 안정성을 높일 수 있습니다."},"prompt-forecasting":{core:"핵심 개념: history를 prompt처럼 고정하고 future만 생성한다.",pitfall:"흔한 오해: forecasting은 반드시 회귀 출력이어야 한다고 보는 것.",checkpointQ:"prompt forecasting이 zero-shot 이해에 중요한 이유는?",checkpointA:"과거를 조건으로 두고 미래를 생성하는 foundation model 관점을 가장 직관적으로 보여주기 때문입니다."},"zero-shot":{core:"핵심 개념: 전이는 매핑 암기가 아니라 구조적 prior 학습의 시험이다.",pitfall:"흔한 오해: zero-shot 성능은 단지 모델 크기가 크면 자동으로 좋아진다고 보는 것.",checkpointQ:"논문은 왜 generative prior가 transfer에 유리하다고 보는가?",checkpointA:"데이터셋 특화된 history→future 매핑보다 underlying pattern 자체를 배운다고 보기 때문입니다."},"cross-domain":{core:"핵심 개념: 여러 분포를 함께 학습해야 unified foundation이 보인다.",pitfall:"흔한 오해: 도메인을 섞으면 오히려 항상 성능이 나빠진다고 단정하는 것.",checkpointQ:"cross-domain pretraining이 유니파이드를 보여주는 방식은?",checkpointA:"서로 다른 데이터셋에서도 공통적으로 유효한 representation과 prior를 배우는지를 시험합니다."},decomposition:{core:"핵심 개념: trend·seasonality·residual 분해는 구조적 힌트 제공 장치다.",pitfall:"흔한 오해: decomposition이 결과 해석용 후처리일 뿐이라고 보는 것.",checkpointQ:"왜 decomposition이 gating SFT와 잘 맞는가?",checkpointA:"분해된 성분이 backbone에 주입될 명시적 구조 신호를 제공하기 때문입니다."},gating:{core:"핵심 개념: gating은 pretrained backbone을 완전히 갈아엎지 않고 조정한다.",pitfall:"흔한 오해: fine-tuning은 backbone을 크게 바꿔야만 강력하다고 보는 것.",checkpointQ:"structure-aware gating의 핵심 목적은?",checkpointA:"사전학습된 범용 표현을 유지하면서 태스크 구조에 맞춘 조절을 제공하는 것입니다."},"benchmark-design":{core:"핵심 개념: 설정표는 결과표를 읽는 해석 기준이다.",pitfall:"흔한 오해: 숫자 결과만 보고 task difficulty와 protocol 차이를 무시하는 것.",checkpointQ:"왜 Table 2를 먼저 읽는 습관이 중요한가?",checkpointA:"history length, horizon, dataset 구성이 결과 숫자의 의미를 결정하기 때문입니다."},"long-term":{core:"핵심 개념: 긴 horizon은 안정성과 구조 학습을 함께 요구한다.",pitfall:"흔한 오해: short-term에서 잘하면 long-term도 비슷하게 잘할 거라고 보는 것.",checkpointQ:"long-term forecasting이 어려운 이유는?",checkpointA:"예측 길이가 길어질수록 불확실성과 누적 오차가 동시에 커지기 때문입니다."},"short-term":{core:"핵심 개념: 짧은 horizon은 미세한 modeling 차이를 더 잘 드러낸다.",pitfall:"흔한 오해: short-term은 쉬우니 큰 의미가 없다고 보는 것.",checkpointQ:"short-term 결과가 주는 해석적 장점은?",checkpointA:"비슷한 계열 모델 간에도 복원 정밀도 차이를 더 선명하게 관찰할 수 있습니다."},"multi-task":{core:"핵심 개념: 예측·분류·복원·전이를 하나의 생성 패러다임으로 묶는다.",pitfall:"흔한 오해: 각 태스크마다 완전히 다른 모델이 필요하다고 보는 것.",checkpointQ:"논문이 말하는 unified generative paradigm의 의미는?",checkpointA:"foundation pretraining과 task-aware adaptation이라는 공통 틀로 여러 시간 시계열 작업을 설명하려는 시도입니다."}},v=`flowchart TB
    data["Multi-domain time series"] --> pretrain["Diffusion pretraining"]
    pretrain --> latent["Variational objective<br/>learn data distribution"]
    latent --> zeroshot["Zero-shot forecasting"]
    latent --> multitask["Unified generative foundation"]
    trend["Trend encoder"] --> gate["Structure-aware gating"]
    season["Seasonality encoder"] --> gate
    residual["Residual encoder"] --> gate
    gate --> sft["Task-specific supervised fine-tuning"]
    sft --> results["Cross-domain gains<br/>and stronger downstream performance"]
    classDef source fill:#e7f5ff,stroke:#1971c2,color:#123;
    classDef process fill:#f3d9fa,stroke:#862e9c,color:#321;
    classDef focus fill:#ffe8cc,stroke:#d9480f,color:#431;
    classDef result fill:#d3f9d8,stroke:#2f9e44,color:#132;
    class data,trend,season,residual source;
    class pretrain,latent,gate,sft process;
    class zeroshot,multitask focus;
    class results result;`,l=p[0],t={task:"forecasting",diffusionSteps:180,datasetDiversity:72,gatingStrength:58,historyWindow:512,forecastWindow:192,trendWeight:46,seasonalityWeight:34,residualWeight:20,benchmarkFocus:"zeroShot",evidenceFocus:"abstract",labFocus:l.id,labDepth:"beginner",labValue:l.default,labCheckpointOpen:!1,labPreset:"balanced"},q=document.querySelector("#app");q.innerHTML=`
  <div class="page-shell">
    <header class="hero" id="top">
      <div class="hero-copy">
        <p class="eyebrow">Paper2Web · Vite · Playwright QA</p>
        <h1>GPT4TS 논문 학습 페이지</h1>
        <p class="hero-summary">
          <strong>GPD4TS / GPT4TS</strong>는 시계열 분석을 위한 <em>generative pretrained diffusion paradigm</em>을 제안합니다.
          이 페이지는 논문의 핵심을 <span>문제 → 방법 → 실험 → 학습 실험실</span> 순서로 빠르게 이해하게 돕습니다.
        </p>
        <div class="hero-actions">
          <a class="primary-btn" href="#learning-lab">인터랙티브 학습 시작</a>
          <a class="secondary-btn" href="#paper-map">방법 다이어그램 보기</a>
        </div>
        <ul class="hero-metrics" aria-label="paper highlights">
          <li><strong>15%</strong><span>LLM 기반 baseline 대비 평균 향상</span></li>
          <li><strong>1/9.4</strong><span>비교 LLM 대비 파라미터 규모</span></li>
          <li><strong>6</strong><span>핵심 시계열 태스크 범위</span></li>
        </ul>
      </div>
      <aside class="hero-panel">
        <div class="panel-card">
          <p class="panel-label">논문 한 줄 요약</p>
          <h2>확산 기반 생성 사전학습을 시계열 foundation model로 확장</h2>
          <p>
            작은 단일 태스크 실험을 넘어, <strong>cross-domain generalization</strong>, <strong>zero-shot transfer</strong>,
            그리고 <strong>structure-aware gating SFT</strong>를 하나의 학습 프레임으로 묶습니다.
          </p>
        </div>
      </aside>
    </header>

    <nav class="section-nav" aria-label="학습 네비게이션">
      <a href="#why-it-matters">왜 중요한가</a>
      <a href="#paper-map">방법 맵</a>
      <a href="#figure-table-atlas">Figure/Table 근거</a>
      <a href="#learning-lab">인터랙티브 랩</a>
      <a href="#lab-suite">15 Labs</a>
      <a href="#interactive-studio">More interactive</a>
      <a href="#evidence">논문 근거</a>
      <a href="#takeaways">핵심 정리</a>
    </nav>

    <main>
      <section class="content-section" id="why-it-matters">
        <div class="section-heading">
          <p class="section-kicker">Step 1</p>
          <h2>왜 이 논문이 중요한가?</h2>
        </div>
        <div class="card-grid three">
          <article class="info-card">
            <h3>기존 한계</h3>
            <p>작고 단일 도메인인 데이터셋, 특정 태스크 전용 설계, 약한 zero-shot 일반화가 기존 시계열 모델의 병목으로 지적됩니다.</p>
          </article>
          <article class="info-card">
            <h3>핵심 아이디어</h3>
            <p>LLM의 “사전학습 패러다임”을 차용하되, 시계열에는 <strong>diffusion generative modeling</strong>을 중심에 둡니다.</p>
          </article>
          <article class="info-card">
            <h3>주요 차별점</h3>
            <p>예측만이 아니라 분류, 결측 복원, 크로스 도메인 전이까지 하나의 unified generative framework로 설명합니다.</p>
          </article>
        </div>
      </section>

      <section class="content-section" id="paper-map">
        <div class="section-heading">
          <p class="section-kicker">Step 2</p>
          <h2>논문 방법 맵</h2>
          <p>Mermaid 다이어그램으로 사전학습, zero-shot 활용, 구조 인식 SFT의 관계를 한 번에 봅니다.</p>
        </div>
        <div class="diagram-card">
          <pre class="mermaid" id="method-diagram">${v}</pre>
        </div>
      </section>

      <section class="content-section" id="figure-table-atlas" data-testid="figure-table-section">
        <div class="section-heading">
          <p class="section-kicker">Step 3</p>
          <h2>논문 Figure / Table 기반 섹션</h2>
          <p>캡션과 표의 수치를 그대로 학습 포인트로 재구성했습니다. 그림은 “무슨 역할인지”, 표는 “어떤 설정과 결과를 보여주는지”에 집중해 읽을 수 있습니다.</p>
        </div>

        <div class="atlas-grid">
          <div class="atlas-column">
            ${L.map(e=>`
                  <article class="atlas-card figure-card">
                    <p class="mini-label">${e.label}</p>
                    <h3>${e.title}</h3>
                    <p class="atlas-caption">${e.caption}</p>
                    <p class="source-note">${e.source}</p>
                    <ul class="bullet-list">
                      ${e.bullets.map(a=>`<li>${a}</li>`).join("")}
                    </ul>
                  </article>`).join("")}

            <article class="atlas-card figure-rebuild-card" data-testid="figure-rebuilds">
              <p class="mini-label">Figure-style reconstruction</p>
              <h3>원문 Figure를 읽기 쉬운 블록으로 재구성</h3>

              <div class="figure-rebuild-grid">
                <div class="mini-figure">
                  <p class="mini-figure-title">Figure 1 reconstruction</p>
                  <div class="pipeline-flow">
                    <div class="flow-node">History prompt</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-node noise">Forward diffusion</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-node restore">Reverse denoising</div>
                    <div class="flow-arrow">→</div>
                    <div class="flow-node target">Future forecast</div>
                  </div>
                </div>

                <div class="mini-figure">
                  <p class="mini-figure-title">Figure 2 reconstruction</p>
                  <div class="gating-figure">
                    <div class="encoder-stack">
                      <span>Trend ENC</span>
                      <span>Seasonality ENC</span>
                      <span>Residual ENC</span>
                    </div>
                    <div class="gate-core">Gating modulation</div>
                    <div class="backbone-stack">
                      <span>Diffusion block 1</span>
                      <span>⋮</span>
                      <span>Diffusion block N</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div class="atlas-column">
            <article class="atlas-card table-card">
              <p class="mini-label">Table 2</p>
              <h3>Benchmark setting 요약</h3>
              <p class="atlas-caption">Table 2는 태스크별 데이터셋 범위와 historical / future length를 정리합니다.</p>
              <div class="table-scroll">
                <table class="paper-table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Datasets</th>
                      <th>History</th>
                      <th>Future</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${C.map(e=>`
                          <tr>
                            ${e.map(a=>`<td>${a}</td>`).join("")}
                          </tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </article>

            <article class="atlas-card table-card">
              <p class="mini-label">Selected rows from Tables 4 & 5</p>
              <h3>결과를 빠르게 읽는 최소 표</h3>
              <p class="atlas-caption">논문 표 전체를 복제하지 않고, 본문 메시지를 이해하는 데 중요한 대표 행만 추렸습니다.</p>
              <div class="result-stack">
                ${M.map(e=>`
                      <div class="result-row">
                        <strong>${e[0]}</strong>
                        <span>${e[1]}</span>
                        <span>${e[2]}</span>
                        <span class="result-highlight">${e[3]}</span>
                      </div>`).join("")}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="content-section" id="learning-lab">
        <div class="section-heading">
          <p class="section-kicker">Step 4</p>
          <h2>인터랙티브 학습 랩</h2>
          <p>버튼으로 학습 관점을 바꾸고, 슬라이더로 모델 직관을 조절해 보세요.</p>
        </div>

        <div class="lab-layout">
          <div class="task-selector" role="tablist" aria-label="학습 관점 선택">
            ${Object.entries(g).map(([e,a])=>`
                  <button class="task-chip ${e===t.task?"active":""}" data-task="${e}" role="tab" aria-selected="${e===t.task}">
                    ${a}
                  </button>`).join("")}
          </div>

          <div class="lab-grid">
            <article class="lab-card emphasis">
              <p class="mini-label">현재 학습 관점</p>
              <h3 id="task-title">${g[t.task]}</h3>
              <p id="task-description">${b[t.task]}</p>
              <ul id="task-facts" class="bullet-list">
                ${f[t.task].map(e=>`<li>${e}</li>`).join("")}
              </ul>
            </article>

            <article class="lab-card">
              <p class="mini-label">Diffusion intuition controls</p>
              <label class="slider-field" for="diffusionSteps">
                <span>Diffusion steps</span>
                <output id="diffusionStepsValue">${t.diffusionSteps}</output>
              </label>
              <input id="diffusionSteps" data-testid="diffusion-slider" type="range" min="20" max="300" value="${t.diffusionSteps}" />

              <label class="slider-field" for="datasetDiversity">
                <span>Dataset diversity</span>
                <output id="datasetDiversityValue">${t.datasetDiversity}</output>
              </label>
              <input id="datasetDiversity" data-testid="diversity-slider" type="range" min="10" max="100" value="${t.datasetDiversity}" />

              <label class="slider-field" for="gatingStrength">
                <span>Gating strength</span>
                <output id="gatingStrengthValue">${t.gatingStrength}</output>
              </label>
              <input id="gatingStrength" data-testid="gating-slider" type="range" min="0" max="100" value="${t.gatingStrength}" />
            </article>

            <article class="lab-card insight-card">
              <p class="mini-label">실시간 해석</p>
              <div class="score-row">
                <div>
                  <span>Generalization score</span>
                  <strong id="generalizationScore"></strong>
                </div>
                <div>
                  <span>SFT boost</span>
                  <strong id="sftBoost"></strong>
                </div>
              </div>
              <p id="labInsight"></p>
              <div class="bar-cluster" aria-label="relative strengths">
                <div>
                  <span>Zero-shot</span>
                  <div class="bar-track"><div id="zeroShotBar" class="bar-fill"></div></div>
                </div>
                <div>
                  <span>Task specialization</span>
                  <div class="bar-track"><div id="specializationBar" class="bar-fill alt"></div></div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="content-section" id="lab-suite" data-testid="lab-suite-section">
        <div class="section-heading">
          <p class="section-kicker">Step 5</p>
          <h2>15 Interactive Learning Labs</h2>
          <p>논문이 다루는 기초 지식, 이론, 기법, 평가를 약 15개의 상호작용 랩으로 확장했습니다. 왼쪽에서 주제를 고르고, 오른쪽에서 입문/이론/응용 관점으로 학습하세요.</p>
        </div>

        <div class="lab-suite-layout">
          <div class="lab-suite-list" role="tablist" aria-label="15 learning labs">
            ${p.map(e=>`
                  <button class="lab-suite-chip ${e.id===t.labFocus?"active":""}" data-lab-id="${e.id}" type="button">
                    <span>${e.label}</span>
                    <small>${e.group}</small>
                  </button>`).join("")}
          </div>

          <article class="lab-suite-viewer">
            <p class="mini-label" id="labSuiteGroup">${l.group}</p>
            <h3 id="labSuiteTitle">${l.title}</h3>
            <p id="labSuiteSummary" class="atlas-caption">${l.summary}</p>
            <p id="labSuiteSource" class="source-note">${l.source}</p>

            <div class="lab-depth-tabs" role="tablist" aria-label="lab depth">
              <button class="depth-chip active" data-lab-depth="beginner" type="button">입문</button>
              <button class="depth-chip" data-lab-depth="theory" type="button">이론</button>
              <button class="depth-chip" data-lab-depth="application" type="button">응용</button>
            </div>

            <label class="slider-field" for="labValue">
              <span id="labSuiteControlLabel">${l.controlLabel}</span>
              <output id="labSuiteValueOutput">${l.default}${l.unit}</output>
            </label>
            <input
              id="labValue"
              data-testid="lab-suite-slider"
              type="range"
              min="${l.min}"
              max="${l.max}"
              step="${l.step}"
              value="${l.default}"
            />

            <div class="lab-suite-meter">
              <div id="labMeterFill" class="lab-suite-meter-fill"></div>
            </div>

            <div class="lab-preset-row" role="group" aria-label="lab presets">
              <button class="lab-preset-chip" data-lab-preset="low" type="button">Low</button>
              <button class="lab-preset-chip active" data-lab-preset="balanced" type="button">Balanced</button>
              <button class="lab-preset-chip" data-lab-preset="high" type="button">High</button>
            </div>

            <div class="score-row">
              <div>
                <span id="labSuiteScoreLabel">${l.scoreLabel}</span>
                <strong id="labSuiteScore"></strong>
              </div>
              <div>
                <span>학습 모드</span>
                <strong id="labSuiteDepthLabel">입문</strong>
              </div>
            </div>

            <div class="lab-axis-grid">
              <div class="lab-axis-card">
                <span>Robustness</span>
                <strong id="labAxisRobustness"></strong>
              </div>
              <div class="lab-axis-card">
                <span>Flexibility</span>
                <strong id="labAxisFlexibility"></strong>
              </div>
              <div class="lab-axis-card">
                <span>Task fit</span>
                <strong id="labAxisTaskFit"></strong>
              </div>
            </div>

            <div class="lab-comparison-grid">
              <article class="lab-compare-card">
                <span>Conventional view</span>
                <p id="labBaselineView"></p>
              </article>
              <article class="lab-compare-card improved">
                <span>GPT4TS view</span>
                <p id="labModelView"></p>
              </article>
            </div>

            <article class="lab-mental-model-card">
              <span>Mental model</span>
              <p id="labMentalModel"></p>
            </article>
            <div id="labVisualBoard" class="lab-visual-board"></div>

            <div id="labConceptGrid" class="lab-concept-grid"></div>
            <div id="labScenarioGrid" class="lab-scenario-grid"></div>
            <p id="labSuiteInsight"></p>
            <ul id="labSuiteTakeaways" class="bullet-list"></ul>

            <div class="lab-checkpoint-card">
              <p class="mini-label">Self-check</p>
              <p id="labCoreConcept" class="lab-meta-text"></p>
              <p id="labPitfall" class="lab-meta-text warning"></p>
              <p id="labCheckpointQuestion" class="lab-meta-text"></p>
              <button id="labCheckpointToggle" data-testid="lab-checkpoint-toggle" class="secondary-btn" type="button">정답 보기</button>
              <p id="labCheckpointAnswer" class="lab-answer" hidden></p>
            </div>
          </article>
        </div>
      </section>

      <section class="content-section" id="interactive-studio" data-testid="interactive-studio-section">
        <div class="section-heading">
          <p class="section-kicker">Step 6</p>
          <h2>More interactive parts</h2>
          <p>논문을 읽는 방식을 3개 더 추가했습니다: prompt window 시뮬레이터, 구조 비중 믹서, benchmark lens explorer.</p>
        </div>

        <div class="studio-grid">
          <article class="studio-card">
            <p class="mini-label">Interactive Part 1</p>
            <h3>Prompt window simulator</h3>
            <p class="atlas-caption">Table 2의 history/future length를 직접 바꾸며 foundation model 입력 길이가 어떻게 달라지는지 봅니다.</p>

            <label class="slider-field" for="historyWindow">
              <span>History window</span>
              <output id="historyWindowValue">${t.historyWindow}</output>
            </label>
            <input id="historyWindow" data-testid="history-slider" type="range" min="96" max="720" step="16" value="${t.historyWindow}" />

            <label class="slider-field" for="forecastWindow">
              <span>Forecast horizon</span>
              <output id="forecastWindowValue">${t.forecastWindow}</output>
            </label>
            <input id="forecastWindow" data-testid="forecast-slider" type="range" min="24" max="720" step="24" value="${t.forecastWindow}" />

            <div class="window-visual" aria-label="prompt window visualization">
              <div class="window-segment history" id="historyBar"></div>
              <div class="window-segment forecast" id="forecastBar"></div>
            </div>
            <div class="window-legend">
              <span class="legend-chip history">History context</span>
              <span class="legend-chip forecast">Forecast target</span>
            </div>
            <div class="studio-output">
              <strong id="promptWindowTotal"></strong>
              <p id="promptWindowNarrative"></p>
            </div>
          </article>

          <article class="studio-card">
            <p class="mini-label">Interactive Part 2</p>
            <h3>Structure-aware gating mixer</h3>
            <p class="atlas-caption">Figure 2의 trend / seasonality / residual encoder 중 무엇이 더 강하게 작동하는지 비율로 조절해 봅니다.</p>

            <label class="slider-field" for="trendWeight">
              <span>Trend</span>
              <output id="trendWeightValue">${t.trendWeight}</output>
            </label>
            <input id="trendWeight" data-testid="trend-slider" type="range" min="0" max="100" value="${t.trendWeight}" />

            <label class="slider-field" for="seasonalityWeight">
              <span>Seasonality</span>
              <output id="seasonalityWeightValue">${t.seasonalityWeight}</output>
            </label>
            <input id="seasonalityWeight" data-testid="seasonality-slider" type="range" min="0" max="100" value="${t.seasonalityWeight}" />

            <label class="slider-field" for="residualWeight">
              <span>Residual</span>
              <output id="residualWeightValue">${t.residualWeight}</output>
            </label>
            <input id="residualWeight" data-testid="residual-slider" type="range" min="0" max="100" value="${t.residualWeight}" />

            <div class="mix-bars">
              <div class="mix-segment trend" id="trendBar"></div>
              <div class="mix-segment seasonality" id="seasonalityBar"></div>
              <div class="mix-segment residual" id="residualBar"></div>
            </div>
            <div class="mix-labels">
              <span id="trendPctBadge" class="mix-badge trend">Trend 0%</span>
              <span id="seasonalityPctBadge" class="mix-badge seasonality">Seasonality 0%</span>
              <span id="residualPctBadge" class="mix-badge residual">Residual 0%</span>
            </div>
            <div class="studio-output">
              <strong id="gatingLead"></strong>
              <p id="gatingNarrative"></p>
            </div>
          </article>

          <article class="studio-card">
            <p class="mini-label">Interactive Part 3</p>
            <h3>Benchmark lens explorer</h3>
            <p class="atlas-caption">Table 2~5 중 어떤 벤치마크 프레임으로 논문을 읽을지 선택하면 핵심 해석을 바꿔 보여줍니다.</p>

            <div class="lens-tabs" role="tablist" aria-label="benchmark lens">
              ${Object.entries(d).map(([e,a])=>`
                    <button class="lens-chip ${e===t.benchmarkFocus?"active":""}" data-benchmark="${e}" type="button">
                      ${a.label}
                    </button>`).join("")}
            </div>

            <div class="studio-output benchmark-output">
              <strong id="benchmarkTitle">${d[t.benchmarkFocus].title}</strong>
              <span id="benchmarkStat" class="benchmark-stat">${d[t.benchmarkFocus].stat}</span>
              <p id="benchmarkNarrative">${d[t.benchmarkFocus].summary}</p>
            </div>
            <div class="lens-summary-grid">
              <div class="lens-summary-card">
                <span>Focus</span>
                <strong id="benchmarkFocusBadge">${d[t.benchmarkFocus].label}</strong>
              </div>
              <div class="lens-summary-card">
                <span>Signal</span>
                <strong id="benchmarkSignal">transfer</strong>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="content-section" id="evidence">
        <div class="section-heading">
          <p class="section-kicker">Step 7</p>
          <h2>논문 근거로 읽는 포인트</h2>
        </div>
        <div class="card-grid two">
          <article class="info-card evidence-card">
            <h3>Abstract 기반 요약</h3>
            <p>논문은 diffusion 기반 생성 사전학습이 time series analysis에서 <strong>generalization</strong>, <strong>unification</strong>, <strong>zero-shot transfer</strong>를 높인다고 주장합니다.</p>
            <p>특히 cross-domain application, zero-shot learning, long-term forecasting에서 기존 LLM 기반 접근보다 평균 15% 높은 성능을 보고합니다.</p>
          </article>
          <article class="info-card evidence-card">
            <h3>Method 기반 요약</h3>
            <p>표준 DDPM 과정을 통해 데이터 분포를 학습하고, downstream fine-tuning 단계에서는 trend, seasonality, residual encoder를 거치는 <strong>structure-aware gating</strong>을 사용합니다.</p>
            <p>즉, foundation model은 넓게 배우고, SFT는 구조를 주입해 태스크별 성능을 끌어올립니다.</p>
          </article>
        </div>

        <div class="evidence-explorer" data-testid="evidence-explorer">
          <div class="lens-tabs" role="tablist" aria-label="evidence explorer">
            ${Object.entries(c).map(([e,a])=>`
                  <button class="evidence-chip ${e===t.evidenceFocus?"active":""}" data-evidence="${e}" type="button">
                    ${a.label}
                  </button>`).join("")}
          </div>
          <article class="atlas-card evidence-panel">
            <p class="mini-label">Evidence explorer</p>
            <h3 id="evidenceTitle">${c[t.evidenceFocus].label}</h3>
            <p id="evidenceSource" class="source-note">${c[t.evidenceFocus].source}</p>
            <p id="evidenceClaim">${c[t.evidenceFocus].claim}</p>
            <blockquote id="evidenceExcerpt" class="evidence-excerpt">${c[t.evidenceFocus].excerpt}</blockquote>
            <p id="evidenceWhy">${c[t.evidenceFocus].why}</p>
          </article>
        </div>
      </section>

      <section class="content-section" id="takeaways">
        <div class="section-heading">
          <p class="section-kicker">Step 8</p>
          <h2>이 페이지에서 기억해야 할 3가지</h2>
        </div>
        <div class="takeaway-list">
          <article class="takeaway-item">
            <span>01</span>
            <div>
              <h3>패러다임 전환</h3>
              <p>시계열 모델링을 작은 전용 모델 경쟁이 아니라, foundation pretraining 경쟁으로 재구성합니다.</p>
            </div>
          </article>
          <article class="takeaway-item">
            <span>02</span>
            <div>
              <h3>생성 모델의 반격</h3>
              <p>논문은 generative approach가 discriminative baseline보다 약하다는 통념을 정면으로 뒤집으려 합니다.</p>
            </div>
          </article>
          <article class="takeaway-item">
            <span>03</span>
            <div>
              <h3>사전학습 + 구조 주입</h3>
              <p>pretraining으로 범용성을 확보하고, structure-aware gating SFT로 실제 태스크 적합성을 보강합니다.</p>
            </div>
          </article>
        </div>
      </section>
    </main>
  </div>
`;async function z(){const{default:e}=await T(async()=>{const{default:n}=await import("./mermaid.core-zaYsGAAi.js").then(s=>s.bH);return{default:n}},__vite__mapDeps([0,1]),import.meta.url);e.initialize({startOnLoad:!1,theme:"base",themeVariables:{primaryColor:"#f3d9fa",primaryTextColor:"#1f1230",primaryBorderColor:"#8b5cf6",lineColor:"#6d28d9",secondaryColor:"#e7f5ff",tertiaryColor:"#d3f9d8",fontFamily:"Inter, Pretendard, system-ui, sans-serif"},flowchart:{useMaxWidth:!0,htmlLabels:!0,curve:"basis"}});const a=document.querySelector("#method-diagram"),{svg:i}=await e.render("gpt4ts-diagram-rendered",v);a.outerHTML=`<div class="mermaid-output" data-testid="mermaid-diagram">${i}</div>`}function W(){const e=Math.round(t.datasetDiversity*.6+t.diffusionSteps*.15+(100-Math.abs(t.gatingStrength-55))*.25),a=Math.round(t.gatingStrength*.55+t.datasetDiversity*.2+(t.task==="forecasting"?8:t.task==="crossDomain"?5:11));return{generalization:Math.min(e,100),boost:Math.min(a,100)}}function D(e,a){return t.task==="zeroShot"?`데이터 다양성 ${t.datasetDiversity}%와 diffusion step ${t.diffusionSteps}의 조합은 zero-shot 전이에 ${e}점 수준의 자신감을 줍니다. gating은 과도하지 않을수록 범용 표현을 덜 훼손합니다.`:t.task==="crossDomain"?`크로스 도메인 학습에선 dataset diversity가 핵심입니다. 현재 설정은 분포 차이를 견디는 일반화 ${e}점, fine-tuning 보강 ${a}점을 시사합니다.`:t.task==="classification"?`분류/복원 관점에서는 structure-aware gating의 영향이 더 큽니다. 현재 gating ${t.gatingStrength}%는 task specialization을 ${a}점 수준으로 끌어올립니다.`:`예측 관점에서는 diffusion step이 충분히 크고 gating이 중간 수준일 때 미래 구간 복원 안정성이 높아집니다. 현재 구성은 일반화 ${e}점, SFT 보강 ${a}점입니다.`}function y(){document.querySelector("#task-title").textContent=g[t.task],document.querySelector("#task-description").textContent=b[t.task],document.querySelector("#task-facts").innerHTML=f[t.task].map(e=>`<li>${e}</li>`).join(""),document.querySelectorAll(".task-chip").forEach(e=>{const a=e.dataset.task===t.task;e.classList.toggle("active",a),e.setAttribute("aria-selected",String(a))})}function h(){document.querySelector("#diffusionStepsValue").textContent=t.diffusionSteps,document.querySelector("#datasetDiversityValue").textContent=t.datasetDiversity,document.querySelector("#gatingStrengthValue").textContent=t.gatingStrength;const{generalization:e,boost:a}=W();document.querySelector("#generalizationScore").textContent=`${e}/100`,document.querySelector("#sftBoost").textContent=`${a}/100`,document.querySelector("#labInsight").textContent=D(e,a);const i=Math.max(18,Math.min(100,e)),n=Math.max(18,Math.min(100,a));document.querySelector("#zeroShotBar").style.width=`${i}%`,document.querySelector("#specializationBar").style.width=`${n}%`}function S(){document.querySelector("#historyWindowValue").textContent=t.historyWindow,document.querySelector("#forecastWindowValue").textContent=t.forecastWindow;const e=t.historyWindow+t.forecastWindow,a=e>=1e3?"foundation-scale window":e>=600?"balanced pretraining window":"compact forecasting window",i=Math.round(t.historyWindow/e*100),n=Math.max(0,100-i);document.querySelector("#historyBar").style.width=`${i}%`,document.querySelector("#forecastBar").style.width=`${n}%`,document.querySelector("#promptWindowTotal").textContent=`Input window: ${t.historyWindow} + ${t.forecastWindow} = ${e}`,document.querySelector("#promptWindowNarrative").textContent=`${a}로 읽을 수 있습니다. 현재 비중은 history ${i}% / forecast ${n}%이며, history가 길수록 prior context가 늘고 horizon이 길수록 reverse diffusion이 복원해야 할 미래 구간이 커집니다.`}function k(){document.querySelector("#trendWeightValue").textContent=t.trendWeight,document.querySelector("#seasonalityWeightValue").textContent=t.seasonalityWeight,document.querySelector("#residualWeightValue").textContent=t.residualWeight;const e=Math.max(1,t.trendWeight+t.seasonalityWeight+t.residualWeight),a=Math.round(t.trendWeight/e*100),i=Math.round(t.seasonalityWeight/e*100),n=Math.max(0,100-a-i);document.querySelector("#trendBar").style.width=`${a}%`,document.querySelector("#seasonalityBar").style.width=`${i}%`,document.querySelector("#residualBar").style.width=`${n}%`,document.querySelector("#trendPctBadge").textContent=`Trend ${a}%`,document.querySelector("#seasonalityPctBadge").textContent=`Seasonality ${i}%`,document.querySelector("#residualPctBadge").textContent=`Residual ${n}%`;const s=[["Trend",t.trendWeight],["Seasonality",t.seasonalityWeight],["Residual",t.residualWeight]].sort((r,o)=>o[1]-r[1]);document.querySelector("#gatingLead").textContent=`Dominant encoder: ${s[0][0]}`,document.querySelector("#gatingNarrative").textContent=`${s[0][0]} 비중이 가장 높습니다. 현재 비율은 trend ${a}% / seasonality ${i}% / residual ${n}%로, ${s[0][0].toLowerCase()} 정보가 layer modulation을 주도하는 해석에 가깝습니다.`}function w(){const e=d[t.benchmarkFocus],a={crossDomain:"generalization",longTerm:"stability",shortTerm:"efficiency",zeroShot:"transfer"};document.querySelectorAll(".lens-chip").forEach(i=>{i.classList.toggle("active",i.dataset.benchmark===t.benchmarkFocus)}),document.querySelector("#benchmarkTitle").textContent=e.title,document.querySelector("#benchmarkStat").textContent=e.stat,document.querySelector("#benchmarkNarrative").textContent=e.summary,document.querySelector("#benchmarkFocusBadge").textContent=e.label,document.querySelector("#benchmarkSignal").textContent=a[t.benchmarkFocus]}function $(){const e=c[t.evidenceFocus];document.querySelectorAll(".evidence-chip").forEach(a=>{a.classList.toggle("active",a.dataset.evidence===t.evidenceFocus)}),document.querySelector("#evidenceTitle").textContent=e.label,document.querySelector("#evidenceSource").textContent=e.source,document.querySelector("#evidenceClaim").textContent=e.claim,document.querySelector("#evidenceExcerpt").textContent=e.excerpt,document.querySelector("#evidenceWhy").textContent=e.why}function x(){return p.find(e=>e.id===t.labFocus)??p[0]}function E(e){return e==="theory"?"이론":e==="application"?"응용":"입문"}function P(e){const a=Math.abs(t.labValue-e.sweetSpot),i=Math.max(1,e.max-e.min);return Math.max(20,Math.min(100,Math.round(100-a/i*100)))}function A(e,a){return a==="low"?Math.max(e.min,Math.round(e.sweetSpot-(e.max-e.min)*.2)):a==="high"?Math.min(e.max,Math.round(e.sweetSpot+(e.max-e.min)*.2)):e.sweetSpot}function B(e,a){return`${e.notes[t.labDepth]} 현재 ${e.controlLabel}는 ${t.labValue}${e.unit}이고, ${e.scoreLabel}는 ${a}/100으로 해석됩니다.`}function V(e){return[["입문",e.notes.beginner,t.labDepth==="beginner"],["이론",e.notes.theory,t.labDepth==="theory"],["응용",e.notes.application,t.labDepth==="application"]].map(([a,i,n])=>`
        <article class="lab-concept-card ${n?"active":""}">
          <span>${a}</span>
          <p>${i}</p>
        </article>`).join("")}function j(e,a){const i=Math.max(e.min,Math.round(e.sweetSpot-(e.max-e.min)*.2)),n=Math.min(e.max,Math.round(e.sweetSpot+(e.max-e.min)*.2)),s=t.labValue<e.sweetSpot?"under":t.labValue>e.sweetSpot?"over":"balanced",r={under:"낮은 설정",balanced:"균형 설정",over:"높은 설정"},o={under:`${e.controlLabel}가 ${i}${e.unit} 부근이면 기초 현상은 보기 쉽지만 성능/표현력은 제한될 수 있습니다.`,balanced:`${e.controlLabel}가 sweet spot ${e.sweetSpot}${e.unit} 부근이면 ${e.scoreLabel}가 가장 안정적으로 해석됩니다.`,over:`${e.controlLabel}가 ${n}${e.unit} 이상이면 더 공격적인 설정이 되지만 복잡성이나 불안정성이 커질 수 있습니다.`};return["under","balanced","over"].map(m=>`
        <article class="lab-scenario-card ${s===m?"active":""}">
          <strong>${r[m]}</strong>
          <p>${o[m]}</p>
        </article>`).join("")}function O(e,a){const i=Math.round(t.labValue/Math.max(1,e.max)*100),n=Math.max(20,Math.min(100,Math.round((a+(t.labDepth==="theory"?8:0))*.95))),s=Math.max(20,Math.min(100,Math.round(i+(e.group==="기법"?15:5)))),r=Math.max(20,Math.min(100,Math.round(a+(e.group==="평가"?6:e.group==="종합"?10:0))));return{robustness:n,flexibility:s,taskFit:r}}function G(e,a){const i=`단일 회귀/단일 설정 중심으로 보면 ${e.controlLabel} ${t.labValue}${e.unit}에서 ${e.scoreLabel.toLowerCase()}를 ${Math.max(15,a-18)}/100 수준으로 해석하기 쉽습니다.`,n=`GPT4TS 관점에선 같은 설정도 pretraining prior와 구조 정보 덕분에 ${e.scoreLabel.toLowerCase()}를 ${a}/100으로 더 넓게 해석할 수 있습니다.`;return{baseline:i,gpt4ts:n}}function R(e){return{"ts-basics":"시계열을 “패턴 위에 노이즈가 덮인 파형”으로 생각해 보세요. 노이즈 비율을 바꿀수록 눈으로 구조를 읽는 난도가 달라집니다.","domain-shift":"도메인 시프트는 “학습한 나라와 시험 보는 나라가 다른 상황”과 같습니다. 분포 차이가 클수록 기존 매핑은 불안정해집니다.","forward-diffusion":"forward diffusion은 그림에 안개를 점점 끼우는 과정과 비슷합니다. 원래 구조가 단계적으로 흐려집니다.","reverse-diffusion":"reverse diffusion은 안개 낀 장면을 조금씩 걷어내며 원본을 복원하는 과정으로 이해할 수 있습니다.",objective:"objective는 “복원 문제를 얼마나 학습하기 쉬운 형태로 바꾸느냐”의 문제입니다.","channel-independence":"채널 독립성은 여러 악기를 한 오케스트라로 듣되, 각 악보는 따로 읽는 방식과 비슷합니다.","prompt-forecasting":"prompt forecasting은 과거를 힌트 카드처럼 쥐고 미래를 이어 쓰는 생성 문제입니다.","zero-shot":"zero-shot은 답을 외운 것이 아니라 문제 푸는 원리를 배웠는지 시험하는 상황입니다.","cross-domain":"cross-domain pretraining은 여러 지역 지도를 동시에 익혀서 낯선 도시도 덜 헤매는 상태를 노립니다.",decomposition:"분해는 하나의 복잡한 파형을 세 가지 렌즈로 나눠 보는 일입니다: 추세, 계절성, 잔차.",gating:"gating은 backbone 전체를 교체하지 않고 필요한 회로만 조절하는 디머 스위치에 가깝습니다.","benchmark-design":"설정표는 실험 경기장의 규칙표입니다. 규칙을 알아야 점수의 의미를 알 수 있습니다.","long-term":"long-term forecasting은 멀리 있는 물체를 예측하는 것처럼 불확실성이 빠르게 커지는 작업입니다.","short-term":"short-term forecasting은 근거리 초점 조절과 같아서 미세한 모델 차이가 더 잘 보입니다.","multi-task":"unified paradigm은 여러 일을 다른 도구로 하는 대신, 하나의 범용 도구에 어댑터를 끼우는 그림입니다."}[e.id]??"이 랩은 논문 개념을 mental model로 재해석해 직관적으로 이해하도록 돕습니다."}function I(e,a,i){const n=Math.max(12,Math.round(a-18)),s=Math.max(18,a),r=`
    <div class="visual-compare-bars">
      <div><span>Conventional</span><div class="visual-bar-track"><div class="visual-bar-fill baseline" style="width:${n}%"></div></div></div>
      <div><span>GPT4TS</span><div class="visual-bar-track"><div class="visual-bar-fill improved" style="width:${s}%"></div></div></div>
    </div>`;return["forward-diffusion","reverse-diffusion","objective"].includes(e.id)?`
      <div class="visual-sequence">
        <div class="visual-node soft">Signal</div>
        <div class="visual-arrow">→</div>
        <div class="visual-node mid">Noise schedule</div>
        <div class="visual-arrow">→</div>
        <div class="visual-node strong">Restoration</div>
      </div>
      ${r}`:["domain-shift","zero-shot","cross-domain"].includes(e.id)?`
      <div class="visual-transfer-map">
        <div class="visual-domain source">Source domain</div>
        <div class="visual-transfer-arrow">⇢ ${i.flexibility}/100</div>
        <div class="visual-domain target">Target domain</div>
      </div>
      ${r}`:["decomposition","gating","channel-independence"].includes(e.id)?`
      <div class="visual-stack-model">
        <div class="visual-stack-left">
          <span>Trend</span>
          <span>Seasonality</span>
          <span>Residual</span>
        </div>
        <div class="visual-gate-core">Modulate</div>
        <div class="visual-stack-right">
          <span>Block A</span>
          <span>Block B</span>
          <span>Block C</span>
        </div>
      </div>
      ${r}`:["benchmark-design","long-term","short-term","multi-task"].includes(e.id)?`
      <div class="visual-benchmark-grid">
        <div class="visual-benchmark-card"><span>Rigor</span><strong>${i.robustness}</strong></div>
        <div class="visual-benchmark-card"><span>Scope</span><strong>${i.flexibility}</strong></div>
        <div class="visual-benchmark-card"><span>Fit</span><strong>${i.taskFit}</strong></div>
      </div>
      ${r}`:`
    <div class="visual-signal-layers">
      <div class="signal-layer trend-layer" style="width:${Math.max(24,100-t.labValue)}%"></div>
      <div class="signal-layer seasonal-layer" style="width:${Math.max(20,a)}%"></div>
      <div class="signal-layer noise-layer" style="width:${Math.max(12,t.labValue)}%"></div>
    </div>
    ${r}`}function u(){const e=x(),a=P(e),i=F[e.id],n=O(e,a),s=G(e,a);document.querySelectorAll(".lab-suite-chip").forEach(o=>{o.classList.toggle("active",o.dataset.labId===t.labFocus)}),document.querySelectorAll(".depth-chip").forEach(o=>{o.classList.toggle("active",o.dataset.labDepth===t.labDepth)}),document.querySelectorAll(".lab-preset-chip").forEach(o=>{o.classList.toggle("active",o.dataset.labPreset===t.labPreset)}),document.querySelector("#labSuiteGroup").textContent=e.group,document.querySelector("#labSuiteTitle").textContent=e.title,document.querySelector("#labSuiteSummary").textContent=e.summary,document.querySelector("#labSuiteSource").textContent=e.source,document.querySelector("#labSuiteControlLabel").textContent=e.controlLabel;const r=document.querySelector("#labValue");r.min=String(e.min),r.max=String(e.max),r.step=String(e.step),r.value=String(t.labValue),document.querySelector("#labSuiteValueOutput").textContent=`${t.labValue}${e.unit}`,document.querySelector("#labSuiteScoreLabel").textContent=e.scoreLabel,document.querySelector("#labSuiteScore").textContent=`${a}/100`,document.querySelector("#labSuiteDepthLabel").textContent=E(t.labDepth),document.querySelector("#labAxisRobustness").textContent=`${n.robustness}/100`,document.querySelector("#labAxisFlexibility").textContent=`${n.flexibility}/100`,document.querySelector("#labAxisTaskFit").textContent=`${n.taskFit}/100`,document.querySelector("#labBaselineView").textContent=s.baseline,document.querySelector("#labModelView").textContent=s.gpt4ts,document.querySelector("#labMentalModel").textContent=R(e),document.querySelector("#labVisualBoard").innerHTML=I(e,a,n),document.querySelector("#labSuiteInsight").textContent=B(e,a),document.querySelector("#labSuiteTakeaways").innerHTML=e.takeaways.map(o=>`<li>${o}</li>`).join(""),document.querySelector("#labConceptGrid").innerHTML=V(e),document.querySelector("#labScenarioGrid").innerHTML=j(e),document.querySelector("#labCoreConcept").textContent=i.core,document.querySelector("#labPitfall").textContent=i.pitfall,document.querySelector("#labCheckpointQuestion").textContent=i.checkpointQ,document.querySelector("#labCheckpointAnswer").textContent=i.checkpointA,document.querySelector("#labCheckpointAnswer").hidden=!t.labCheckpointOpen,document.querySelector("#labCheckpointToggle").textContent=t.labCheckpointOpen?"정답 숨기기":"정답 보기",document.querySelector("#labMeterFill").style.width=`${a}%`}function N(){document.querySelectorAll(".task-chip").forEach(e=>{e.addEventListener("click",()=>{t.task=e.dataset.task,y(),h()})}),["diffusionSteps","datasetDiversity","gatingStrength"].forEach(e=>{document.querySelector(`#${e}`).addEventListener("input",a=>{t[e]=Number(a.target.value),h()})}),["historyWindow","forecastWindow"].forEach(e=>{document.querySelector(`#${e}`).addEventListener("input",a=>{t[e]=Number(a.target.value),S()})}),["trendWeight","seasonalityWeight","residualWeight"].forEach(e=>{document.querySelector(`#${e}`).addEventListener("input",a=>{t[e]=Number(a.target.value),k()})}),document.querySelectorAll(".lens-chip").forEach(e=>{e.addEventListener("click",()=>{t.benchmarkFocus=e.dataset.benchmark,w()})}),document.querySelectorAll(".evidence-chip").forEach(e=>{e.addEventListener("click",()=>{t.evidenceFocus=e.dataset.evidence,$()})}),document.querySelectorAll(".lab-suite-chip").forEach(e=>{e.addEventListener("click",()=>{const a=p.find(i=>i.id===e.dataset.labId);a&&(t.labFocus=a.id,t.labValue=a.default,t.labPreset="balanced",t.labCheckpointOpen=!1,u())})}),document.querySelectorAll(".depth-chip").forEach(e=>{e.addEventListener("click",()=>{t.labDepth=e.dataset.labDepth,u()})}),document.querySelector("#labValue").addEventListener("input",e=>{t.labValue=Number(e.target.value),t.labPreset="custom",u()}),document.querySelector("#labCheckpointToggle").addEventListener("click",()=>{t.labCheckpointOpen=!t.labCheckpointOpen,u()}),document.querySelectorAll(".lab-preset-chip").forEach(e=>{e.addEventListener("click",()=>{const a=x();t.labPreset=e.dataset.labPreset,t.labValue=A(a,t.labPreset),u()})})}await z();y();h();S();k();w();$();u();N();
