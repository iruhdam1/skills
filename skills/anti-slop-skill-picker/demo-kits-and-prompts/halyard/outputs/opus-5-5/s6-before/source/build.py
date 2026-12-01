import pathlib
P=pathlib.Path(__file__).parent
f=lambda n:(P/n).read_text()
LOGO,CARD=f("logo.svg.frag"),f("card.frag")
H1='Refunds without the <span class="strike">spreadsheet</span>'
SUB='How software companies handle prorations, credits and revenue reversals automatically, with no manual reconciliation.'
def page(name,w,h,css,body):
    (P/f"{name}.html").write_text(f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="shared.css">
<style>:root{{--w:{w}px;--h:{h}px}}{css}</style></head><body>{body}</body></html>''')

# LinkedIn 1200x627
page("linkedin",1200,627,"""
.sheet{left:560px;top:-20px;grid-template-columns:44px repeat(6,150px);grid-auto-rows:44px;font-size:15px;opacity:.75;
 -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%)}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,var(--navy) 46%,rgba(11,27,43,.0) 75%)}
.logo{position:absolute;left:64px;top:56px;font-size:30px}
.eyebrow{position:absolute;left:64px;top:156px;font-size:17px}
h1{position:absolute;left:64px;top:196px;width:560px;font-size:72px}
.sub{position:absolute;left:64px;top:372px;width:470px;font-size:21px}
.cta{position:absolute;left:64px;top:497px;font-size:20px;padding:16px 28px}
.card{right:70px;top:110px;width:420px;padding:28px 30px;transform:rotate(1.5deg)}
.card .top{font-size:13px}.pill{font-size:14px;padding:6px 12px}
.card .cust{font-size:24px;margin-top:22px}.card .plan{font-size:15px;margin-top:4px}
.card .amt{font-size:52px;margin:16px 0 14px}.row{font-size:16px;padding:11px 0}
""",f'''<div class="sheet">{f("sheet_7x14.frag")}</div><div class="fade"></div>
<div class="logo">{LOGO}Halyard</div>
<div class="eyebrow"><span class="dot"></span>Live webinar</div>
<h1>{H1}</h1><p class="sub">{SUB}</p>
<div class="cta">Save your seat →</div>
<div class="card">{CARD}</div>''')

# Email header 1200x400 (600px @2x)
page("email-header",1200,400,"""
.sheet{left:620px;top:-10px;grid-template-columns:40px repeat(7,130px);grid-auto-rows:40px;font-size:14px;opacity:.7;
 -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 35%)}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,var(--navy) 50%,rgba(11,27,43,0) 80%)}
.logo{position:absolute;left:64px;top:48px;font-size:30px}
.eyebrow{position:absolute;left:64px;top:132px;font-size:18px}
h1{position:absolute;left:64px;top:170px;width:640px;font-size:76px}
.card{right:64px;top:54px;width:380px;padding:24px 26px;transform:rotate(1.5deg)}
.card .top{font-size:12px}.pill{font-size:13px;padding:5px 11px}
.card .cust{font-size:22px;margin-top:16px}.card .plan{font-size:14px;margin-top:3px}
.card .amt{font-size:44px;margin:10px 0 8px}.row{font-size:15px;padding:8px 0}
.row:nth-child(n+3){display:none}.rows .row:nth-child(2){border-bottom:0}
""",f'''<div class="sheet">{f("sheet_8x7.frag")}</div><div class="fade"></div>
<div class="logo">{LOGO}Halyard</div>
<div class="eyebrow"><span class="dot"></span>Live webinar</div>
<h1>{H1}</h1>
<div class="card">{CARD}</div>''')

# Instagram story 1080x1920 (key content kept inside ~250px top/bottom safe zones)
page("instagram-story",1080,1920,"""
.sheet{left:-20px;top:820px;grid-template-columns:50px repeat(4,280px);grid-auto-rows:52px;font-size:20px;opacity:.7;
 -webkit-mask-image:linear-gradient(180deg,transparent 0,#000 25%,#000 70%,transparent 100%)}
.wrap{position:absolute;left:84px;right:84px;top:250px;bottom:250px;display:flex;flex-direction:column}
.logo{font-size:44px}
.eyebrow{font-size:26px;margin-top:70px}
h1{font-size:120px;margin-top:30px}
.sub{font-size:33px;margin-top:40px;width:860px}
.card{position:relative;margin:56px 0 0 40px;width:820px;padding:44px 50px;transform:rotate(-1.5deg)}
.card .top{font-size:22px}.pill{font-size:24px;padding:9px 18px}
.card .cust{font-size:40px;margin-top:30px}.card .plan{font-size:25px;margin-top:6px}
.card .amt{font-size:88px;margin:18px 0 16px}.row{font-size:27px;padding:13px 0}
.cta{align-self:center;margin-top:auto;font-size:34px;padding:26px 52px;white-space:nowrap}
""",f'''<div class="sheet">{f("sheet_5x22.frag")}</div>
<div class="wrap">
<div class="logo">{LOGO}Halyard</div>
<div class="eyebrow"><span class="dot"></span>Live webinar</div>
<h1>Refunds without<br>the <span class="strike">spreadsheet</span></h1><p class="sub">{SUB}</p>
<div class="card">{CARD}</div>
<div class="cta">Save your seat ↗</div></div>''')
