Page image: https://www.ultralytics.com/challenge/opengraph-image

YOLO27 Challenge: $100,000 Object Detection Competition | Ultralytics

# Ultralytics YOLO27 Challenge. Faster and more accurate. $100,000 in prizes.

Train an object detector that lands above the Ultralytics YOLO27 speed-accuracy curve on COCO: faster, more accurate, or both. The best entries share $100,000, and architectures we adopt ship in official Ultralytics YOLO releases with their authors credited.

Registration opens January 27, 2027. Every competitor gets $30 in Ultralytics Platform credits.

COCO mAP 50-95 

Above the YOLO27 curve

YOLO27n 42.6 YOLO27s 50.1 YOLO27m 56.4 YOLO27l 60.5 Your model +3.0 mAP, 1.4× faster Nano Small Medium Large

1.00× 1.76× 3.47× 6.76×

Latency relative to YOLO27n, 50% GPU and 50% CPU, log scale

Total prizes

$100,000

Platform credits per competitor

$30

Registration opens

Jan 27

Submissions close

Apr 27

## Scored on two axes. Speed and accuracy, on the Pareto curve.

Every entry is a point on the plane of latency against COCO accuracy, and the four YOLO27 models are the curve to beat. A model above the curve is a Pareto improvement: faster at equal accuracy, more accurate at equal latency, or both. Entries are ranked by the area they add above the YOLO27 curve, so both directions count.

Latency up to 1.00×

### Nano track

Ends at YOLO27n: 42.6 mAP, 0.44 ms GPU, 16.1 ms CPU.

Latency 1.00× to 1.76×

### Small track

Ends at YOLO27s: 50.1 mAP, 0.64 ms GPU, 33.2 ms CPU.

Latency 1.76× to 3.47×

### Medium track

Ends at YOLO27m: 56.4 mAP, 1.01 ms GPU, 74.8 ms CPU.

Latency 3.47× to 6.76×

### Large track

Ends at YOLO27l: 60.5 mAP, 1.86 ms GPU, 149.6 ms CPU.

## Start from YOLO27. Change anything but the data.

Fork the open-source Ultralytics repository, train the YOLO27 baseline from scratch, then change the architecture, loss, label assignment, augmentation, or schedule. Submit weights, code, and a short technical report on Ultralytics Platform. We export, time, and score every entry and post it to the public leaderboard. The starter kit with the exact training and evaluation settings ships when registration opens.

baseline.py (preview)

```
from ultralytics import YOLO

# Build YOLO27n from its config: random weights, no pretraining
model = YOLO("yolo27n.yaml")

# Train from scratch on COCO train2017 at 640 px
model.train(data="coco.yaml", imgsz=640)

# The exports we time: TensorRT on GPU, ONNX on CPU
model.export(format="engine", half=True)
model.export(format="onnx")

```

## $100,000 in prizes. Fourteen prizes.

Prizes are paid in cash and Ultralytics Platform credits.

- $50,000

### Overall

The team whose best entries, one per track, together cover the most area above the YOLO27 curve.

- 1st $30,000
- 2nd $15,000
- 3rd $5,000
- $30,000

### Track winners

The entry that adds the most area above the curve in each of the four latency tracks.

- 4 × $7,500
- $10,000

### Midpoint leaders

The leading entry in each track on March 10, 2027, paid once we have reproduced the result.

- 4 × $2,500
- $10,000

### Best technical reports

The three reports that best explain what changed and show, with ablations, why it works.

- 1st $5,000
- 2nd $3,000
- 3rd $2,000

## Key dates. January to May 2027.

Jan 27

### Registration opens

Official rules, starter kit, and measured baselines are published. Submissions open.

Mar 10

### Midpoint prizes

The leader of each track wins $2,500.

Apr 27

### Submissions close

Your best entry in each track counts.

May 10

### Winners announced

After we retrain the top entries and score them on the held-out test set.

## Your name on the model. Adopted architectures ship in Ultralytics YOLO.

Ultralytics YOLO runs billions of inferences a day. If we adopt your architecture in an official release, you are named as its author in the documentation, the release notes, and any paper we publish about it.

GitHub stars

141.3K+

Downloads

364.8M+

Uses / day

4.8B+

Contributors

1.3K+

## Rules. The constraints every entry meets.

The official rules are published when registration opens. If they differ from this page, they apply.

### COCO from scratch

Train on COCO train2017 only, from random initialization, at 640 pixels. No external data, no pretrained weights, and no distillation from models trained on other data.

### Latency is 50% GPU, 50% CPU

We export every entry with the standard Ultralytics pipeline and time it end to end on one reference machine, on GPU and on CPU. Each latency is divided by the YOLO27n latency and the two are averaged.

### Held-out test set

The public leaderboard reports accuracy on COCO val2017. Final rankings use a held-out test set that no entrant has seen.

### Results must reproduce

We retrain prize candidates from the submitted code. A gain has to exceed seed-to-seed variance to count.

### Winners release their work

Prize-winning code and weights are released as open source and licensed to Ultralytics for inclusion in official models.

### Teams of up to four

One team per person, one account per person, and a daily limit on scored submissions.

## Frequently asked questions

- ### What is the Ultralytics YOLO27 Challenge?

It is an open competition to advance the speed-accuracy tradeoff of real-time object detection. You train a detector on COCO that lands above the Ultralytics YOLO27 curve of mAP 50-95 against latency. $100,000 in prizes goes to the best entries, and architectures we adopt in an official Ultralytics YOLO release are credited to their authors.
- ### How are entries scored?

On two axes at once. Every entry is a point on the plane of latency against COCO mAP 50-95, and the four YOLO27 models, joined on a log-latency axis, are the curve to beat. For scoring, the first and last segments of the curve are extended beyond YOLO27n and YOLO27l along the same line. A model above the curve is a Pareto improvement. Entries are ranked by the area they add above the curve: the region that is slower and less accurate than your model but still above YOLO27, measured in mAP against log latency, as on the plot above. A model that is only slightly faster or only slightly more accurate adds a sliver, and a model that is clearly both adds the most. YOLO27 is scored on the same test set and machine as the entries.
- ### What is a track?

A track is a latency range. Nano covers models up to the latency of YOLO27n, Small covers models between YOLO27n and YOLO27s, Medium between YOLO27s and YOLO27m, and Large between YOLO27m and YOLO27l. Each range includes its upper limit, and models slower than YOLO27l are not ranked. Your model's measured latency decides its track, and the entry that adds the most area above the curve in each track wins it. An entry's area is not cut off at the edge of its track. The overall prize goes to the team whose best entries, one per track, together cover the most area above the curve, with overlapping area counted once.
- ### How is latency measured?

We export and time every entry ourselves on one reference machine at 640 pixels, end to end, on GPU and on CPU. Each latency is divided by the YOLO27n latency on the same device, and the two ratios are averaged with equal weight. The hardware, software versions, and measurement script are published with the official rules. The latencies on this page are the published YOLO27 figures, and the measured baselines replace them when registration opens.
- ### What am I allowed to change?

Anything about the model and how it trains: backbone, neck, head, losses, label assignment, augmentation, optimizer, and schedule. The data is fixed. Entries train from random initialization on COCO train2017 only, with no external data, no pretrained weights, and no distillation from models trained on other data.
- ### Who can enter?

Anyone of legal age can enter, alone or in a team of up to four, wherever a competition like this is lawful. Students, researchers, hobbyists, and companies are all welcome. Ultralytics staff cannot enter. The official rules set the full eligibility terms.
- ### When can I register, and how do I get the $30 in credits?

Registration opens on January 27, 2027. Every registered competitor receives $30 in Ultralytics Platform credits, one grant per person. Leave your email at the top of this page and we will tell you when registration opens.
- ### Do I have to train on Ultralytics Platform?

No. Train wherever you like, including on your own GPUs. Submissions, scoring, and the leaderboard run on Ultralytics Platform, and your credits are there when you want cloud GPUs.
- ### Who owns my work?

You do. To receive a prize, you release the winning code and weights as open source and grant Ultralytics a license to include them in official Ultralytics YOLO releases. The official rules set the exact terms. Entries that do not win a prize stay entirely yours.

Registration opens January 27, 2027

- 5001 Judicial Way, Frederick, MD 21703, US
- 50 York Way, London, N1 9AB, GB
- Calle de las Huertas, 11, Centro, Madrid, 28012, ES
- Industrious, 386 Park Ave S, Units 1818 + 1819, New York, NY 10016, US
- 6F, CR Land Tower D, 91 Kefa Rd, Shenzhen, Guangdong 518057, CN

- Contact us
- hello@ultralytics.com

© 2026 Ultralytics Inc. All rights reserved.