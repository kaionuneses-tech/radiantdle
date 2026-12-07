// Fonte: vlr.gg (estatísticas de cada evento). Linha = "TAG jogador agente_mais_jogado rating".
const TEAM_NAMES = {
  "100T":"100 Thieves", ACE:"Acend", BLG:"Bilibili Gaming", BME:"BOOM Esports", C9:"Cloud9 Blue", CR:"Crazy Raccoon",
  DRG:"Dragon Ranger Gaming", EDG:"EDward Gaming", EG:"Evil Geniuses", ENVY:"Team Envy", FNC:"Fnatic", FPX:"FunPlus Phoenix",
  FS:"FULL SENSE", FUR:"FURIA", FUT:"FUT Esports", G2:"G2 Esports", GE:"Global Esports", GEN:"Gen.G", GIA:"Giants Gaming",
  GMB:"Gambit Esports", GX:"GIANTX", JDG:"JD Gaming", KC:"Karmine Corp", KRX:"DRX", "KRÜ":"KRÜ Esports", LEV:"LEVIATÁN",
  LOUD:"LOUD", MIBR:"MIBR", NAVI:"Natus Vincere", NRG:"NRG", NS:"Nongshim RedForce", OPTC:"OpTic Gaming", PRX:"Paper Rex",
  RRQ:"Rex Regum Qeon", SEN:"Sentinels", T1:"T1", TE:"Trace Esports", TH:"Team Heretics", TL:"Team Liquid", TLN:"Talon Esports",
  TS:"Team Secret", TYL:"TYLOO", VIT:"Team Vitality", VKS:"Team Vikings", VS:"Vision Strikers", X10:"X10 CRIT", XIA:"XERXIA",
  XLG:"Xi Lai Gaming", XSET:"XSET", ZETA:"ZETA DIVISION",
};

const EVENTS = [
{ name:"Champions 2026", year:2026, champ:"LOUD", data:`
LOUD lukxo Chamber 1.22 355 252 51
LOUD erde Omen 1.21 310 242 158
LOUD tkzin Neon 1.02 325 299 73
LOUD DaviH Fade 0.98 222 237 134
LOUD Darker Omen 0.92 242 274 149
100T Cryocells Chamber 1.17 315 227 57
100T Timotino Neon 1.09 309 265 98
100T Asuna Phoenix 1.07 267 247 130
100T bang Omen 1.07 262 240 162
100T vora Sova 0.98 229 239 124
GE PatMen Omen 1.17 128 109 48
GE xavi8k Omen 1.08 105 101 49
GE Kr1stal Fade 1.03 99 102 49
GE UdoTan Neon 0.90 113 123 36
GE Autumn Yoru 0.82 93 112 28
TL kamo Raze 1.13 136 116 30
TL Kicks Omen 1.03 105 106 65
TL GSR Yoru 1.03 119 113 32
TL trexx Fade 1.00 97 107 57
TL nAts Cypher 0.89 99 110 27
NRG keiko Chamber 1.12 185 157 63
NRG brawk Sova 1.09 177 162 75
NRG mada Neon 0.97 180 184 59
NRG Ethan Kayo 0.97 148 171 114
NRG skuba Omen 0.93 149 168 79
G2 trent Skye 1.12 265 224 119
G2 BABYBAY Chamber 1.07 264 245 73
G2 valyn Omen 1.04 250 246 132
G2 jawgemo Neon 0.94 262 278 81
G2 leaf Viper 0.94 241 260 96
KC N4RRATE Chamber 1.12 128 109 32
KC SUYGETSU Viper 1.00 108 100 34
KC Avez Fade 1.00 113 108 44
KC LewN Neon 0.91 117 116 26
KC dos9 Omen 0.92 82 99 70
VIT Sayonara Sova 1.10 345 299 121
VIT PROFEK Omen 0.97 296 306 148
VIT Derke Chamber 0.96 353 344 74
VIT Jamppi Fade 0.99 345 330 115
VIT Chronicle Neon 0.94 318 345 127
FUT yetujey Cypher 1.09 92 79 19
FUT KROSTALY Sova 1.08 90 78 27
FUT sociablEE Omen 0.98 76 79 50
FUT xeus Phoenix 0.95 86 86 23
FUT s0pp Neon 0.92 94 93 24
T1 iZu Fade 1.06 225 205 69
T1 Meteor Chamber 0.96 238 229 43
T1 Munchkin Sage 0.93 198 221 111
T1 stax Omen 0.83 160 216 148
T1 BuZz Neon 0.83 222 251 71
PRX something Yoru 1.06 188 163 37
PRX Jinggg Raze 1.05 183 175 54
PRX d4v41 Chamber 0.98 170 163 39
PRX invy Fade 0.96 153 167 85
PRX f0rsakeN Omen 0.94 156 171 85
JDG crownfisher Omen 0.95 56 67 35
JDG jkuro Waylay 0.94 59 70 19
JDG BerLIN Sova 0.90 55 70 25
JDG zhe Yoru 0.86 60 66 12
JDG Yuicaw Cypher 0.74 46 71 15
XLG happywei Cypher 0.90 52 60 16
XLG Lysoar Omen 0.89 54 64 22
XLG Rarga Yoru 0.87 54 67 8
XLG WsLeo Fade 0.87 49 60 29
XLG NoMan Waylay 0.52 39 72 15
NS Xross Fade 1.01 168 175 61
NS Francis Yoru 0.97 197 196 47
NS Ivy Sage 0.97 176 183 59
NS Rb Omen 0.92 163 180 90
NS Dambi Neon 0.84 171 215 77
TYL slowly Chamber 0.93 68 73 6
TYL Erv Omen 0.81 48 68 24
TYL SiuFatBB Fade 0.78 41 62 12
TYL splash Neon 0.78 58 79 15
TYL Scales Viper 0.71 48 70 15
EDG ZmjjKK Neon 1.02 58 57 8
EDG Smoggy Omen 0.88 46 56 19
EDG nobody Fade 0.82 45 61 20
EDG CHICHOO Cypher 0.77 34 56 20
EDG stew Neon 0.58 36 66 22
`},
{ name:"Masters London 2026", year:2026, champ:"LEV", data:`
LEV Neon Chamber 1.21 366 267 113
LEV spikeziN Neon 1.15
LEV blowz Sova 1.10 289 265 168
LEV Sato Phoenix 1.10 362 311 137
LEV kiNgg Vyse 1.00 272 261 151
TH koshmaras Neon 0.94 65 76 17
TH benjyfishy Vyse 0.89 59 73 19
TH RieNs Fade 0.84 59 75 23
TH Boo Omen 0.71 46 74 29
TH Wo0t Raze 0.67 53 79 12
FS primmie Jett 1.40 103 68 14
FS Crws Viper 0.82 52 75 32
FS Killua Fade 0.75 53 74 15
FS JitBoyS Neon 0.71 53 76 34
FS Leviathan Omen 0.65 48 80 26
DRG vo0kashu Cypher 1.21 79 70 31
DRG Nicc Skye 1.08 69 65 25
DRG SpiritZ1 Waylay 0.84 64 75 15
DRG Flex1n Omen 0.80 47 72 42
DRG Life Chamber 0.75 59 77 16
`},
{ name:"Champions 2025", year:2025, champ:"NRG", data:`
MIBR aspas Neon 1.33 319 192 44
MIBR cortezia Viper 1.08 237 186 68
MIBR Verno Sova 1.05 220 191 110
MIBR artzin Kayo 0.99 219 209 124
MIBR xenom Omen 0.97 180 190 175
TH RieNs Fade 1.17 203 178 85
TH Wo0t Chamber 1.03 193 183 40
TH MiniBoo Yoru 0.93 183 192 41
TH benjyfishy Deadlock 0.89 152 184 71
TH Boo Omen 0.88 128 172 135
NRG brawk Sova 1.16 275 236 128
NRG skuba Viper 1.09 266 228 94
NRG mada Yoru 1.00 284 268 71
NRG s0m Omen 0.99 258 266 140
NRG Ethan Omen 0.98 225 243 157
FNC kaajak Yoru 1.15 372 311 90
FNC Chronicle Viper 1.07 326 304 125
FNC Alfajer Killjoy 1.06 299 263 72
FNC crashies Sova 1.00 283 292 129
FNC Boaster Omen 0.89 220 285 172
SEN johnqt Viper 1.14 85 75 34
SEN zekken Neon 0.98 94 100 39
SEN N4RRATE Fade 0.95 79 91 49
SEN Zellsis Vyse 0.80 68 88 34
SEN bang Omen 0.79 67 85 37
EDG Smoggy Omen 1.13 88 81 48
EDG ZmjjKK Yoru 1.04 97 90 22
EDG nobody Sova 0.99 74 76 19
EDG CHICHOO Viper 0.89 70 78 30
EDG Jieni7 Neon 0.82 77 93 27
G2 leaf Viper 1.11 213 188 69
G2 jawgemo Yoru 1.05 214 196 54
G2 valyn Omen 1.03 173 179 100
G2 trent Tejo 0.98 166 170 63
G2 JonahP Fade 0.91 155 184 99
BLG Knight Sova 1.10 65 67 27
BLG nephh Breach 0.94 53 60 28
BLG Levius Cypher 0.93 67 68 16
BLG rushia Omen 0.72 43 73 31
BLG whzy Neon 0.63 49 80 21
PRX something Yoru 1.10 281 240 94
PRX Jinggg Raze 1.05 278 252 84
PRX f0rsakeN Omen 1.03 266 257 149
PRX d4v41 Vyse 1.01 238 230 93
PRX PatMen Fade 0.84 196 235 76
XLG NoMan Skye 1.08 123 104 30
XLG happywei Viper 1.03 118 111 50
XLG Viva Sova 1.01 94 98 46
XLG Rarga Yoru 0.96 115 117 33
XLG coconut Omen 0.77 79 112 69
GX Cloud Sova 1.07 179 176 85
GX westside Cypher 1.00 181 181 49
GX ara Raze 0.97 189 187 35
GX Flickless Viper 0.92 146 175 122
GX grubinho Omen 0.83 156 196 102
DRG SpiritZ1 Yoru 1.06 80 78 32
DRG Demon1 Vyse 1.01 64 63 16
DRG Nicc Breach 0.93 64 68 27
DRG Flex1n Omen 0.85 61 72 39
DRG Akeman Waylay 0.85 68 77 16
T1 iZu Yoru 1.04 113 104 22
T1 Meteor Vyse 1.02 110 114 26
T1 DH Omen 0.96 95 106 57
T1 BuZz Neon 0.85 103 112 37
T1 stax Fade 0.76 73 106 46
KRX Flashback Yoru 1.04 380 338 78
KRX HYUNMIN Waylay 1.02 362 327 92
KRX MaKo Omen 1.01 291 284 177
KRX BeYN Sova 0.97 288 294 126
KRX free1ng Vyse 0.86 270 308 97
TL nAts Cypher 1.02 102 96 27
TL keiko Omen 1.00 101 108 38
TL kamo Jett 0.93 100 106 18
TL trexx Sova 0.87 76 104 39
TL paTiTek Kayo 0.81 78 106 54
RRQ Jemkin Jett 0.97 102 96 18
RRQ Monyet Omen 0.92 84 96 55
RRQ Kushy Fade 0.91 86 101 40
RRQ xffero Cypher 0.85 83 94 27
RRQ crazyguy Sova 0.82 67 94 45
`},
{ name:"Champions 2024", year:2024, champ:"EDG", data:`
VIT trexx Sova 1.23 123 99 52
VIT Kicks Kayo 1.05 95 103 75
VIT Sayf Neon 1.01 109 106 33
VIT runneR Cypher 0.91 101 115 40
VIT ceNder Omen 0.88 96 107 48
FNC Derke Raze 1.22 269 202 54
FNC Chronicle Viper 1.21 227 185 84
FNC Alfajer Killjoy 1.09 220 198 68
FNC hiro Fade 0.98 193 190 83
FNC Boaster Astra 0.71 125 185 95
TLN primmie Yoru 1.22 75 57 23
TLN ban Skye 0.98 58 56 17
TLN JitBoyS Omen 0.76 50 69 19
TLN Governor Neon 0.75 50 66 21
TLN Crws Fade 0.51 38 67 20
KRÜ keznit Neon 1.18 130 112 51
KRÜ Shyy Cypher 1.07 121 104 40
KRÜ heat Breach 1.03 114 105 40
KRÜ Melser Omen 0.91 94 109 47
KRÜ mta Sova 0.88 97 112 42
EDG CHICHOO Cypher 1.18 353 284 129
EDG Smoggy Omen 1.14 340 281 165
EDG ZmjjKK Neon 1.10 394 329 95
EDG S1Mon Kayo 0.99 256 287 220
EDG nobody Sova 0.93 282 298 126
GEN Meteor Killjoy 1.17 137 104 26
GEN t3xture Jett 1.14 128 109 27
GEN Karon Omen 0.99 103 103 64
GEN Munchkin Viper 0.95 92 109 75
GEN Lakia Skye 0.61 60 108 46
TH RieNs Sova 1.15 419 359 158
TH Wo0t Gekko 0.99 363 376 213
TH Boo Astra 0.98 354 372 210
TH MiniBoo Raze 0.97 398 403 97
TH benjyfishy Cypher 0.96 388 380 99
LEV aspas Jett 1.14 326 274 68
LEV kiNgg Omen 1.04 271 261 148
LEV C0M Sova 0.98 260 274 109
LEV Mazino Harbor 0.95 279 298 146
LEV tex Cypher 0.88 280 307 76
SEN zekken Raze 1.12 323 275 94
SEN TenZ Omen 1.10 271 251 158
SEN Sacy Sova 1.01 222 247 162
SEN johnqt Cypher 1.00 214 212 101
SEN Zellsis Breach 0.98 220 236 149
TE Kai Cypher 1.10 158 143 36
TE LuoK1ng Omen 1.04 155 141 73
TE FengF Raze 0.95 147 144 21
TE heybay Kayo 0.86 117 148 84
TE Biank Sova 0.82 113 145 71
FPX Autumn Chamber 1.08 86 77 27
FPX AAAAY Fade 0.97 81 77 20
FPX BerLIN Omen 0.96 71 77 41
FPX Lysoar Omen 0.85 66 85 42
FPX Life Yoru 0.71 69 89 16
FUT yetujey Cypher 1.07 72 63 16
FUT cNed Raze 0.99 68 69 11
FUT qRaxs Fade 0.94 50 57 26
FUT AtaKaptan Brimstone 0.80 47 63 30
FUT MrFaliN Gekko 0.78 49 65 31
PRX mindfreak Omen 1.06 104 100 58
PRX f0rsakeN Sova 0.95 94 101 42
PRX d4v41 Killjoy 0.93 89 102 38
PRX something Jett 0.93 97 104 36
PRX Jinggg Raze 0.91 94 107 49
KRX Flashback Cypher 1.04 177 153 54
KRX MaKo Omen 1.02 157 158 95
KRX BuZz Jett 1.01 198 178 40
KRX BeYN Sova 0.95 153 158 63
KRX Foxy9 Kayo 0.93 152 164 97
G2 valyn Harbor 0.99 139 140 67
G2 leaf Killjoy 0.97 140 150 37
G2 trent Sova 0.96 130 146 61
G2 icy Gekko 0.93 129 147 42
G2 JonahP Viper 0.88 125 151 56
BLG Flex1n Omen 0.93 50 60 25
BLG whzy Neon 0.92 62 68 16
BLG Knight Breach 0.80 40 60 33
BLG nephh Fade 0.77 42 62 25
BLG yosemite Viper 0.61 31 60 18
`},
{ name:"Champions 2023", year:2023, champ:"EG", data:`
EG Demon1 Jett 1.26 421 302 80
EG jawgemo Raze 1.08 362 325 154
EG C0M Sova 1.06 330 294 144
EG Ethan Skye 1.06 303 303 265
EG Boostio Killjoy 0.88 291 335 119
FNC Leo Sova 1.23 201 147 119
FNC Alfajer Killjoy 1.22 233 168 36
FNC Derke Raze 1.04 206 180 44
FNC Boaster Astra 0.94 163 182 114
FNC Chronicle Breach 0.94 156 176 116
FPX AAAAY Skye 1.22 76 57 16
FPX Lysoar Killjoy 0.94 60 63 14
FPX Yuicaw Jett 0.91 59 68 13
FPX nizhaoTZH Astra 0.75 42 59 23
FPX BerLIN Omen 0.68 40 67 29
KRÜ keznit Raze 1.21 79 70 21
KRÜ DaveeyS Killjoy 1.06 58 52 15
KRÜ NagZ Viper 0.79 43 60 29
KRÜ Klaus Skye 0.74 49 69 25
KRÜ Melser Harbor 0.69 44 69 24
FUT MrFaliN Killjoy 1.16 160 143 74
FUT qRaxs Kayo 0.98 145 155 91
FUT AtaKaptan Brimstone 0.98 136 154 116
FUT MOJJ Viper 0.97 141 152 60
FUT qw1 Jett 0.86 151 163 18
GIA Cloud Skye 1.15 123 111 62
GIA hoody Omen 1.08 113 113 74
GIA Fit1nho Raze 1.07 130 127 31
GIA rhyme Breach 0.94 94 113 87
GIA nukkye Cypher 0.92 105 119 31
LOUD aspas Raze 1.15 446 355 82
LOUD Less Killjoy 1.14 416 344 100
LOUD cauanzin Skye 1.12 391 348 207
LOUD tuyz Omen 0.98 304 317 247
LOUD saadhak Breach 0.94 310 355 252
BLG whzy Raze 1.13 212 181 41
BLG yosemite Viper 1.05 172 166 64
BLG Biank Sova 0.95 155 174 85
BLG Knight Cypher 0.90 157 172 76
BLG DK Omen 0.79 122 167 81
NAVI SUYGETSU Viper 1.12 148 123 34
NAVI cNed Jett 1.09 163 135 34
NAVI Shao Skye 1.01 126 129 70
NAVI Zyppan Raze 0.89 136 154 59
NAVI ANGE1 Brimstone 0.78 120 161 89
NRG Victor Raze 1.11 106 99 25
NRG s0m Omen 1.03 88 82 53
NRG ardiis Jett 0.98 106 94 32
NRG crashies Skye 0.97 90 89 44
NRG FiNESSE Viper 0.84 67 93 53
T1 Sayaplayer Jett 1.11 105 94 15
T1 xeta Viper 0.98 82 87 34
T1 Munchkin Killjoy 0.97 90 97 29
T1 ban Harbor 0.86 80 98 43
T1 carpe Skye 0.68 70 103 32
TL Sayf Raze 1.08 69 68 26
TL nAts Viper 1.08 70 64 14
TL soulcas Skye 0.79 44 58 25
TL Jamppi Neon 0.78 56 66 6
TL Redgar Astra 0.74 49 71 32
PRX d4v41 Skye 1.08 243 227 153
PRX something Jett 1.07 269 245 73
PRX f0rsakeN Killjoy 1.01 256 255 121
PRX Jinggg Raze 1.00 285 279 92
PRX mindfreak Astra 1.00 214 220 132
EDG CHICHOO Viper 1.07 245 236 110
EDG ZmjjKK Jett 1.01 286 273 66
EDG nobody Skye 0.98 248 266 117
EDG Smoggy Jett 0.96 261 265 77
EDG Haodong Omen 0.89 212 254 167
KRX MaKo Omen 1.06 183 189 145
KRX Zest Viper 1.02 197 201 91
KRX BuZz Raze 1.00 221 216 54
KRX stax Skye 0.95 182 198 101
KRX Rb Killjoy 0.88 163 191 45
ZETA Dep Neon 0.96 70 65 6
ZETA Laz Chamber 0.66 48 60 11
ZETA TENNN Raze 0.66 44 66 9
ZETA SugarZ3ro Brimstone 0.64 38 58 24
ZETA crow Skye 0.47 29 61 23
`},
{ name:"Champions 2022", year:2022, champ:"LOUD", data:`
LEV kiNgg Raze 1.31 159 117 53
LEV Melser Omen 1.06 121 110 59
LEV Shyy Fade 1.00 113 120 88
LEV Tacolilla Chamber 0.95 124 126 39
LEV adverso Sova 0.92 112 126 51
OPTC yay Chamber 1.30 460 306 42
OPTC crashies Sova 1.03 337 324 180
OPTC Victor Kayo 0.96 339 341 121
OPTC Marved Brimstone 0.95 318 340 171
OPTC FiNESSE Viper 0.85 259 329 160
ZETA Laz Chamber 1.27 128 98 31
ZETA Dep Jett 0.95 113 115 22
ZETA SugarZ3ro Brimstone 0.93 97 108 48
ZETA TENNN Raze 0.82 92 111 33
ZETA crow Breach 0.69 69 105 48
FNC Derke Chamber 1.22 292 210 42
FNC Alfajer Raze 1.12 257 219 69
FNC Mistic Skye 1.08 224 207 123
FNC Enzo Fade 0.96 174 193 125
FNC Boaster Brimstone 0.96 186 211 131
LOUD pANcada Omen 1.21 277 221 143
LOUD Less Chamber 1.16 295 226 63
LOUD Sacy Fade 1.13 248 217 151
LOUD saadhak Kayo 1.05 243 240 149
LOUD aspas Raze 0.99 274 261 72
FPX Shao Fade 1.17 242 216 155
FPX SUYGETSU Viper 1.13 265 231 105
FPX Zyppan Raze 1.10 283 266 99
FPX ardiis Chamber 1.04 294 269 73
FPX ANGE1 Omen 0.68 189 276 99
XSET Cryocells Chamber 1.15 242 191 36
XSET BcJ Fade 1.01 195 194 106
XSET zekken Neon 0.99 220 220 59
XSET AYRIN Astra 0.92 172 194 79
XSET dephh Kayo 0.90 169 202 102
KRX MaKo Viper 1.14 300 263 179
KRX BuZz Jett 1.04 324 311 73
KRX stax Breach 0.98 268 270 105
KRX Zest Sova 0.94 260 282 107
KRX Rb Kayo 0.93 275 292 92
100T Will Raze 1.13 135 116 30
100T bang Brimstone 1.11 112 104 56
100T stellar Viper 0.88 87 111 52
100T Derrek Fade 0.86 95 115 46
100T Asuna Skye 0.77 98 124 50
TL ScreaM Raze 1.10 188 169 53
TL Jamppi Chamber 1.07 197 175 41
TL dimasick Omen 0.90 152 177 75
TL Nivera Viper 0.90 160 181 77
TL soulcas Fade 0.86 157 176 74
KRÜ Mazino Sage 1.10 108 100 58
KRÜ keznit Kayo 1.08 112 111 51
KRÜ NagZ Chamber 1.07 110 99 21
KRÜ delz1k Viper 0.94 89 97 36
KRÜ Klaus Sova 0.80 81 107 48
EDG ZmjjKK Chamber 1.06 88 82 16
EDG CHICHOO Viper 1.06 64 66 37
EDG Smoggy Jett 1.02 50 47 24
EDG Life Jett 0.82 27 34 6
EDG Haodong Breach 0.82 65 77 23
EDG nobody Fade 0.79 62 82 20
BME xffero Breach 1.06 103 97 32
BME fl1pzjder Chamber 1.01 88 96 29
BME blaZek1ng Brimstone 0.91 77 92 36
BME Famouz Chamber 0.80 72 102 30
BME BerserX Neon 0.66 72 105 16
XIA sScary Viper 1.04 68 66 33
XIA Crws Breach 1.02 74 78 27
XIA foxz Phoenix 0.85 71 81 14
XIA Sushiboys Killjoy 0.73 54 82 29
XIA Surf Chamber 0.73 63 82 12
FUR dgzin Chamber 1.02 92 84 15
FUR nzr Sova 0.99 79 76 18
FUR qck Killjoy 0.98 77 80 27
FUR Khalil Omen 0.77 64 83 30
FUR mazin Kayo 0.70 61 87 39
PRX d4v41 Sage 1.02 118 123 56
PRX Jinggg Raze 0.93 138 146 36
PRX mindfreak Astra 0.92 97 117 48
PRX f0rsakeN Chamber 0.91 129 133 22
PRX Benkai Fade 0.88 100 126 52
`},
{ name:"Champions 2021", year:2021, champ:"ACE", data:`
FNC Derke Raze 1.28 200 146 34
FNC doma Sage 1.10 151 131 79
FNC MAGNUM Killjoy 1.03 139 129 27
FNC Boaster Sova 0.95 118 132 70
FNC Mistic Viper 0.90 109 134 68
VKS Sacy Sova 1.27 133 105 62
VKS heat Jett 1.21 88 72 8
VKS saadhak Sage 1.09 108 105 59
VKS mwzera Sova 1.02 61 67 21
VKS sutecas Astra 1.00 101 98 44
GMB Chronicle Sova 1.19 295 229 81
GMB nAts Viper 1.11 266 228 95
GMB d3ffo Jett 1.06 275 254 59
GMB Redgar Astra 0.96 213 234 121
GMB sheydos Skye 0.96 240 249 82
ENVY yay Jett 1.19 132 107 22
ENVY crashies Sova 1.18 117 96 51
ENVY Marved Astra 0.99 106 111 50
ENVY FiNESSE Killjoy 0.90 99 108 26
ENVY Victor Skye 0.79 91 112 50
C9 leaf Jett 1.19 210 176 58
C9 xeta Sova 1.07 153 151 87
C9 mitch Killjoy 0.96 152 156 42
C9 Xeppaa Raze 0.91 154 174 77
C9 vanity Astra 0.89 127 163 97
TL ScreaM Reyna 1.17 164 135 31
TL Nivera Viper 1.11 133 115 47
TL L1NK Astra 1.00 120 123 47
TL soulcas Kayo 0.94 126 130 62
TL Jamppi Sova 0.92 124 133 43
ACE cNed Jett 1.15 230 194 62
ACE zeek Raze 1.14 224 187 100
ACE starxo Sage 1.04 208 197 78
ACE BONECOLD Sova 0.98 185 187 83
ACE Kiles Viper 0.85 165 194 77
FUR nzr Sova 1.15 97 85 38
FUR xand Jett 0.99 106 103 23
FUR qck Sage 0.97 89 92 32
FUR Khalil Killjoy 0.89 88 103 41
FUR mazin Astra 0.82 81 99 35
SEN ShahZaM Sova 1.14 160 134 59
SEN TenZ Jett 1.06 152 143 38
SEN SicK Skye 1.05 143 136 55
SEN dapr Cypher 0.90 130 141 52
SEN zombs Astra 0.88 108 131 78
TS dispenser Sage 1.14 132 112 42
TS DubsteP Jett 1.09 141 123 18
TS Witz Reyna 1.01 117 115 43
TS BORKUM Viper 0.94 103 105 41
TS JessieVash Sova 0.94 101 120 64
X10 Sushiboys Cypher 1.12 168 143 45
X10 Patiphan Jett 1.10 168 150 48
X10 foxz Sova 1.00 144 145 57
X10 sScary Astra 0.90 121 137 74
X10 Crws Kayo 0.88 124 151 90
KRÜ keznit Reyna 1.09 272 236 69
KRÜ Mazino Sova 1.01 226 226 92
KRÜ NagZ Jett 0.96 211 214 51
KRÜ Klaus Killjoy 0.90 190 218 73
KRÜ delz1k Astra 0.83 185 230 89
CR Bazzi Sova 1.06 28 31 14
CR Munchkin Sova 0.83 46 62 25
CR neth Breach 0.81 41 62 31
CR Fisker Jett 0.80 55 67 10
CR Medusa Killjoy 0.79 24 32 7
VS BuZz Jett 1.05 136 122 25
VS MaKo Astra 1.04 111 107 64
VS Rb Skye 1.00 106 108 49
VS stax Breach 0.99 126 119 47
VS k1Ng Killjoy 0.93 90 94 31
FS LAMMYSNAX Sova 0.99 61 65 20
FS SuperBusS Astra 0.88 52 61 18
FS PTC Breach 0.83 48 62 26
FS JohnOlsen Jett 0.82 53 68 16
FS SantaGolf Cypher 0.79 41 58 9
`},
];

// Logos: vlr.gg (owcdn)
const TEAM_LOGOS = {
  "100T":"https://owcdn.net/img/603c00d5c5a08.png",
  "VIT":"https://owcdn.net/img/6466d79e1ed40.png",
  "PRX":"https://owcdn.net/img/62bbeba74d5cb.png",
  "NRG":"https://owcdn.net/img/6610f026c1a9e.png",
  "T1":"https://owcdn.net/img/62fe0b8f6b084.png",
  "LOUD":"https://owcdn.net/img/62bbec8dc1b9f.png",
  "G2":"https://owcdn.net/img/633822848a741.png",
  "NS":"https://owcdn.net/img/6399bb707aacb.png",
  "TH":"https://owcdn.net/img/637b755224c12.png",
  "LEV":"https://owcdn.net/img/61b8888cc3860.png",
  "GX":"https://owcdn.net/img/657b2f3fcd199.png",
  "FNC":"https://owcdn.net/img/62a40cc2b5e29.png",
  "MIBR":"https://owcdn.net/img/632be7626d6d9.png",
  "KRX":"https://owcdn.net/img/6a353ee73ab25.png",
  "SEN":"https://owcdn.net/img/62875027c8e06.png",
  "TE":"https://owcdn.net/img/6433a2cc3ae72.png",
  "EDG":"https://owcdn.net/img/62c82049253b2.png",
  "EG":"https://owcdn.net/img/667462f046618.png",
  "FUT":"https://owcdn.net/img/632be9976b8fe.png",
  "BLG":"https://owcdn.net/img/63f25d72216c1.png",
  "OPTC":"https://owcdn.net/img/62058299eef09.png",
  "XSET":"https://owcdn.net/img/62874ec8a2b0c.png",
  "TL":"https://owcdn.net/img/640c381f0603f.png",
  "FPX":"https://owcdn.net/img/5feab33100c1d.png",
  "ACE":"https://owcdn.net/img/62a4157412b4f.png",
  "X10":"https://owcdn.net/img/62bd90e55f45a.png",
  "KRÜ":"https://owcdn.net/img/63976677069e1.png",
  "GMB":"https://owcdn.net/img/5f5e971577783.png",
  "TS":"https://owcdn.net/img/629f13085ead6.png",
  "C9":"https://owcdn.net/img/628addcbd509e.png",
  "GE":"https://owcdn.net/img/629f316ddd4dd.png",
  "KC":"https://owcdn.net/img/627403a0d9e48.png",
  "JDG":"https://owcdn.net/img/64f9825408326.png",
  "XLG":"https://owcdn.net/img/671742f863b9b.png",
  "TYL":"https://owcdn.net/img/63eb60fb08390.png",
  "FS":"https://owcdn.net/img/6537a7954d915.png",
  "DRG":"https://owcdn.net/img/642233fc01f26.png",
  "RRQ":"https://owcdn.net/img/629f17f51e7a3.png",
  "GEN":"https://owcdn.net/img/6970c986eddc6.png",
  "GIA":"https://owcdn.net/img/61dfcae52b0d8.png",
  "NAVI":"https://owcdn.net/img/62a4109ddbd7f.png",
  "ZETA":"https://owcdn.net/img/62a411783d94d.png",
  "BME":"https://owcdn.net/img/629f1bdae82ab.png",
  "FUR":"https://owcdn.net/img/632be843b7d51.png",
  "VKS":"https://owcdn.net/img/609c8ce618abd.png",
  "CR":"https://owcdn.net/img/654cc95339f53.png",
  "VS":"https://owcdn.net/img/6217116c87b89.png"
};

// Fotos dos jogadores: vlr.gg (owcdn); as que faltam vêm da Liquipedia (CC BY-SA 3.0)
const PLAYER_PHOTOS = {
  "aaaay":"https://owcdn.net/img/6780cc68aef3a.png",
  "adverso":"https://owcdn.net/img/69ebd920b5b96.png",
  "alfajer":"https://owcdn.net/img/687e2c40ac175.png",
  "ange1":"https://owcdn.net/img/6792500c3f0df.png",
  "ardiis":"https://owcdn.net/img/6416904081146.png",
  "artzin":"https://owcdn.net/img/6984ec87c63c1.png",
  "aspas":"https://owcdn.net/img/6977f8cf0996f.png",
  "asuna":"https://owcdn.net/img/69704e530cfac.png",
  "atakaptan":"https://owcdn.net/img/65dbdd988fc0f.png",
  "autumn":"https://owcdn.net/img/6a196072ced4f.png",
  "avez":"https://owcdn.net/img/63e4aecb51963.png",
  "ayrin":"https://owcdn.net/img/645be2156a591.png",
  "babybay":"https://owcdn.net/img/6224a67aabf26.png",
  "ban":"https://owcdn.net/img/6561a63a196b9.png",
  "bang":"https://owcdn.net/img/69704e67e3e2b.png",
  "bazzi":"https://owcdn.net/img/645be2484e391.png",
  "bcj":"https://owcdn.net/img/65a1ddb7603b0.png",
  "benjyfishy":"https://owcdn.net/img/69778b2bf3e20.png",
  "benkai":"https://owcdn.net/img/643f88553ede3.png",
  "berlin":"https://owcdn.net/img/6780cc73ecfb7.png",
  "berserx":"https://owcdn.net/img/67fe138f478b7.png",
  "beyn":"https://owcdn.net/img/6360e2fa70458.png",
  "biank":"https://owcdn.net/img/67f0f4250394a.png",
  "blazek1ng":"https://owcdn.net/img/65e1abd656a2e.png",
  "blowz":"https://owcdn.net/img/6b153e942cdd1.png",
  "boaster":"https://owcdn.net/img/687e2c495dcc6.png",
  "bonecold":"https://owcdn.net/img/65251867d8450.png",
  "boo":"https://owcdn.net/img/6af3c176df49b.png",
  "boostio":"https://owcdn.net/img/641693760f427.png",
  "borkum":"https://owcdn.net/img/65a8f72fc3081.png",
  "buzz":"https://owcdn.net/img/696cbe96ec066.png",
  "c0m":"https://owcdn.net/img/641693c3a0312.png",
  "carpe":"https://owcdn.net/img/696cbea3e5601.png",
  "cauanzin":"https://owcdn.net/img/69e024587afee.png",
  "cender":"https://owcdn.net/img/65e9ef1367d85.png",
  "chichoo":"https://owcdn.net/img/677fe4289bb34.png",
  "chronicle":"https://owcdn.net/img/6ab5087447659.png",
  "cloud":"https://owcdn.net/img/646bd06211000.png",
  "cned":"https://owcdn.net/img/696fd4808fcf3.png",
  "coconut":"https://owcdn.net/img/6782529707e67.png",
  "cortezia":"https://owcdn.net/img/69741432dd5e2.png",
  "crashies":"https://owcdn.net/img/687e2c376a05d.png",
  "crazyguy":"https://owcdn.net/img/6821f7746590a.png",
  "crow":"https://owcdn.net/img/65dc4f3024b19.png",
  "crws":"https://owcdn.net/img/6944049622e2a.png",
  "cryocells":"https://owcdn.net/img/69704e38872a4.png",
  "d3ffo":"https://owcdn.net/img/60a0cf20e6b13.png",
  "d4v41":"https://owcdn.net/img/69735f207c9bf.png",
  "dambi":"https://owcdn.net/img/69d5f88fbaaa2.png",
  "dapr":"https://owcdn.net/img/65adacebec3e3.png",
  "darker":"https://owcdn.net/img/69e02450abf75.png",
  "daveeys":"https://owcdn.net/img/6397661283bbe.png",
  "davih":"https://owcdn.net/img/69a8be6cb643d.png",
  "delz1k":"https://owcdn.net/img/60b6c9224021c.png",
  "dep":"https://owcdn.net/img/678a91bae6ff9.png",
  "dephh":"https://owcdn.net/img/641695371ca2b.png",
  "derke":"https://owcdn.net/img/6af3c12d9ec73.png",
  "derrek":"https://owcdn.net/img/67b555baa3969.png",
  "dgzin":"https://owcdn.net/img/689e1886cc5ed.png",
  "dh":"https://owcdn.net/img/67a4c0f02c6a5.png",
  "dimasick":"https://owcdn.net/img/60801766673d8.png",
  "dispenser":"https://owcdn.net/img/6360970fa8125.png",
  "dk":"https://owcdn.net/img/6515ba0f1d218.png",
  "doma":"https://owcdn.net/img/68644d64be9a2.png",
  "dos9":"https://owcdn.net/img/69e903fd4c11a.png",
  "dubstep":"https://owcdn.net/img/6667c2513109c.png",
  "enzo":"https://owcdn.net/img/65a3e4c4873fc.png",
  "erde":"https://owcdn.net/img/6b153e84de62e.png",
  "ethan":"https://owcdn.net/img/6974068bad561.png",
  "f0rsaken":"https://owcdn.net/img/69735f135cf21.png",
  "famouz":"https://owcdn.net/img/67fe1378b7193.png",
  "fengf":"https://owcdn.net/img/67f0f41260680.png",
  "finesse":"https://owcdn.net/img/64168fe1322dd.png",
  "fisker":"https://owcdn.net/img/6138e2e4e31ed.png",
  "fit1nho":"https://owcdn.net/img/6af1e57f844c5.png",
  "fl1pzjder":"https://owcdn.net/img/65a8fcf33e282.png",
  "flashback":"https://owcdn.net/img/676b9cfda9d77.png",
  "flex1n":"https://owcdn.net/img/678260fd260da.png",
  "flickless":"https://owcdn.net/img/678094302930e.png",
  "foxy9":"https://owcdn.net/img/676ba0170dbab.png",
  "foxz":"https://owcdn.net/img/65ef124ea1673.png",
  "francis":"https://owcdn.net/img/69d5f885417ec.png",
  "free1ng":"https://owcdn.net/img/676b9d177fab9.png",
  "governor":"https://owcdn.net/img/6561a47044ca6.png",
  "grubinho":"https://owcdn.net/img/65e74c58670b1.png",
  "haodong":"https://owcdn.net/img/678247ccb12a1.png",
  "happywei":"https://owcdn.net/img/6782528e85d4c.png",
  "heat":"https://owcdn.net/img/6640398c585f8.png",
  "heybay":"https://owcdn.net/img/67f0f41c3f3b5.png",
  "hiro":"https://owcdn.net/img/67925026116a0.png",
  "hoody":"https://owcdn.net/img/6748a61dd9f0d.png",
  "hyunmin":"https://owcdn.net/img/676b9d1f6a2cd.png",
  "icy":"https://owcdn.net/img/6877368f626ce.png",
  "invy":"https://owcdn.net/img/69735f4a21e3b.png",
  "ivy":"https://owcdn.net/img/69d5f899c514c.png",
  "izu":"https://owcdn.net/img/696cbeb2ce31f.png",
  "jamppi":"https://owcdn.net/img/6ab5089ee4194.png",
  "jawgemo":"https://owcdn.net/img/64169400bfed7.png",
  "jemkin":"https://owcdn.net/img/6821f75962425.png",
  "jessievash":"https://owcdn.net/img/65a8f7396035a.png",
  "jieni7":"https://owcdn.net/img/67e2e8846d5a5.png",
  "jinggg":"https://owcdn.net/img/69735f0889a6b.png",
  "jitboys":"https://owcdn.net/img/694404f04f64d.png",
  "jkuro":"https://owcdn.net/img/6780d3d43a117.png",
  "johnolsen":"https://owcdn.net/img/65ef123f66a9f.png",
  "johnqt":"https://owcdn.net/img/69741441b9923.png",
  "jonahp":"https://owcdn.net/img/65e4636c00e46.png",
  "k1ng":"https://owcdn.net/img/64393296771bd.png",
  "kaajak":"https://owcdn.net/img/687e2c5192fe5.png",
  "kai":"https://owcdn.net/img/67f0f409bdfc4.png",
  "kamo":"https://owcdn.net/img/697355a36ffa7.png",
  "karon":"https://owcdn.net/img/676ba061b7251.png",
  "keiko":"https://owcdn.net/img/697406c5ecbcd.png",
  "keznit":"https://owcdn.net/img/687bfb08ac062.png",
  "khalil":"https://owcdn.net/img/62795e26e083a.png",
  "kicks":"https://owcdn.net/img/677d6506baa65.png",
  "kiles":"https://owcdn.net/img/68644d88dad09.png",
  "killua":"https://owcdn.net/img/6944048d3e33c.png",
  "kingg":"https://owcdn.net/img/69234b213a609.png",
  "klaus":"https://owcdn.net/img/63828f6495831.png",
  "knight":"https://owcdn.net/img/677fdffe244c5.png",
  "kr1stal":"https://owcdn.net/img/6a19608e4d952.png",
  "krostaly":"https://owcdn.net/img/697aba0af3cd9.png",
  "kushy":"https://owcdn.net/img/6821f764bd20a.png",
  "l1nk":"https://owcdn.net/img/62249e3975f58.png",
  "lakia":"https://owcdn.net/img/65f66e9636e73.png",
  "lammysnax":"https://owcdn.net/img/65ef1256210d8.png",
  "laz":"https://owcdn.net/img/65dc4f086de87.png",
  "leaf":"https://owcdn.net/img/6613103dd51a4.png",
  "leo":"https://owcdn.net/img/65d5cb904fc7c.png",
  "less":"https://owcdn.net/img/69e64fe599b45.png",
  "leviathan":"https://owcdn.net/img/6944046a70e0c.png",
  "levius":"https://owcdn.net/img/677fdfe36d135.png",
  "lewn":"https://owcdn.net/img/680a9297edd81.png",
  "life":"https://owcdn.net/img/6780cc893eb8f.png",
  "lukxo":"https://owcdn.net/img/6b153e7e6eca4.png",
  "luok1ng":"https://owcdn.net/img/67f0f3ba506f5.png",
  "lysoar":"https://owcdn.net/img/677d1df2d375a.png",
  "mada":"https://owcdn.net/img/697406cf6b086.png",
  "magnum":"https://owcdn.net/img/6a350dd0914c4.png",
  "mako":"https://owcdn.net/img/676b9d064081b.png",
  "marved":"https://owcdn.net/img/6207474eb81b1.png",
  "mazin":"https://owcdn.net/img/65a4933f9b56c.png",
  "mazino":"https://owcdn.net/img/69742ba0b7d17.png",
  "medusa":"https://owcdn.net/img/6138de23e5265.png",
  "melser":"https://owcdn.net/img/687bf97be0429.png",
  "meteor":"https://owcdn.net/img/696cbecabc2af.png",
  "mindfreak":"https://owcdn.net/img/67c70182b6186.png",
  "miniboo":"https://owcdn.net/img/697356d4e6f01.png",
  "mistic":"https://owcdn.net/img/6af4cb416cde1.png",
  "mitch":"https://owcdn.net/img/696eb214bb188.png",
  "mojj":"https://owcdn.net/img/65c7fdaff3aa3.png",
  "monyet":"https://owcdn.net/img/6821f747b910a.png",
  "mrfalin":"https://owcdn.net/img/697aba35e69bd.png",
  "mta":"https://owcdn.net/img/66403a3a6c828.png",
  "munchkin":"https://owcdn.net/img/696cbebe97d8d.png",
  "mwzera":"https://owcdn.net/img/69e6507319f13.png",
  "n4rrate":"https://owcdn.net/img/6974146682328.png",
  "nagz":"https://owcdn.net/img/69e654eb9c676.png",
  "nats":"https://owcdn.net/img/69735612b9b30.png",
  "neon":"https://owcdn.net/img/6b153e71f24ac.png",
  "nephh":"https://owcdn.net/img/677fdff5be5db.png",
  "neth":"https://owcdn.net/img/67963681e94d5.png",
  "nicc":"https://owcdn.net/img/6782611e6a470.png",
  "nivera":"https://owcdn.net/img/64249dd8899a0.png",
  "nizhaotzh":"https://owcdn.net/img/677fbe61a3c45.png",
  "nobody":"https://owcdn.net/img/677fe4210de6e.png",
  "nukkye":"https://owcdn.net/img/646bd0481fdfd.png",
  "nzr":"https://owcdn.net/img/64b6590d6b004.png",
  "pancada":"https://owcdn.net/img/6889ddd3735b1.png",
  "patiphan":"https://owcdn.net/img/6561a77ca19dc.png",
  "patitek":"https://owcdn.net/img/6a350dc9c4aeb.png",
  "patmen":"https://owcdn.net/img/6a19607c9c6c7.png",
  "primmie":"https://owcdn.net/img/6944047b31bc9.png",
  "profek":"https://owcdn.net/img/6ab508b34dc82.png",
  "ptc":"https://owcdn.net/img/698dc49c526de.png",
  "qck":"https://owcdn.net/img/697a76ff5ff78.png",
  "qraxs":"https://owcdn.net/img/65dbc2508d984.png",
  "qw1":"https://owcdn.net/img/655c31c464f1f.png",
  "rarga":"https://owcdn.net/img/6782528608fd1.png",
  "rb":"https://owcdn.net/img/69d5f87b7c32d.png",
  "redgar":"https://owcdn.net/img/60a0cf0e69630.png",
  "rhyme":"https://owcdn.net/img/646bd0595150d.png",
  "riens":"https://owcdn.net/img/69778b71c9366.png",
  "runner":"https://owcdn.net/img/65e9ef0c3da3d.png",
  "rushia":"https://owcdn.net/img/677fdfeb6f40b.png",
  "s0m":"https://owcdn.net/img/64169001cb7f4.png",
  "s1mon":"https://owcdn.net/img/677fe418eaaf8.png",
  "saadhak":"https://owcdn.net/img/69e6509789324.png",
  "sacy":"https://owcdn.net/img/6416954a0788d.png",
  "sato":"https://owcdn.net/img/69234b72ce3db.png",
  "sayaplayer":"https://owcdn.net/img/65cc6eff8fb2b.png",
  "sayf":"https://owcdn.net/img/69753c0206718.png",
  "sayonara":"https://owcdn.net/img/6ab508c3c22c0.png",
  "scales":"https://owcdn.net/img/6848f4745a824.png",
  "scream":"https://owcdn.net/img/64249de08c2e0.png",
  "shahzam":"https://owcdn.net/img/6409c86cb5488.png",
  "shao":"https://owcdn.net/img/6792501581f4f.png",
  "sheydos":"https://owcdn.net/img/65e74c694b17e.png",
  "shyy":"https://owcdn.net/img/687bfb9a9e913.png",
  "sick":"https://owcdn.net/img/6399a54fc4472.png",
  "siufatbb":"https://owcdn.net/img/677d1d70cab8d.png",
  "skuba":"https://owcdn.net/img/6974067806f34.png",
  "slowly":"https://owcdn.net/img/6848f4fd4ff85.png",
  "smoggy":"https://owcdn.net/img/677fe435edc57.png",
  "sociablee":"https://owcdn.net/img/680a926893d7b.png",
  "something":"https://owcdn.net/img/69735f396861f.png",
  "soulcas":"https://owcdn.net/img/657859de6b292.png",
  "spiritz1":"https://owcdn.net/img/67826152e8ca0.png",
  "sscary":"https://owcdn.net/img/651eec4e16bdd.png",
  "starxo":"https://owcdn.net/img/697767895bac5.png",
  "stax":"https://owcdn.net/img/696cbe19de8ff.png",
  "stellar":"https://owcdn.net/img/6416922568477.png",
  "stew":"https://owcdn.net/img/6780d408e3835.png",
  "sugarz3ro":"https://owcdn.net/img/6a3f3a7b079c3.png",
  "sushiboys":"https://owcdn.net/img/68808fb164f1b.png",
  "sutecas":"https://owcdn.net/img/60bfaa6e0ea5f.png",
  "suygetsu":"https://owcdn.net/img/642eabfbd9478.png",
  "t3xture":"https://owcdn.net/img/676ba04aee5f9.png",
  "tacolilla":"https://owcdn.net/img/65dc03ac2e2dd.png",
  "tennn":"https://owcdn.net/img/67934b28300db.png",
  "tenz":"https://owcdn.net/img/6416950ce6638.png",
  "tex":"https://owcdn.net/img/69742b4f94c53.png",
  "timotino":"https://owcdn.net/img/69704e811ce7c.png",
  "tkzin":"https://owcdn.net/img/69e655026b8a8.png",
  "trent":"https://owcdn.net/img/65e466071ca19.png",
  "trexx":"https://owcdn.net/img/6af3c141c0fed.png",
  "tuyz":"https://owcdn.net/img/66306e474531d.png",
  "udotan":"https://owcdn.net/img/6a19608573a71.png",
  "valyn":"https://owcdn.net/img/65e4660ee20e5.png",
  "vanity":"https://owcdn.net/img/66193fd86424a.png",
  "verno":"https://owcdn.net/img/69742b3c25b7c.png",
  "victor":"https://owcdn.net/img/64169062bfcf2.png",
  "viva":"https://owcdn.net/img/6782527d74487.png",
  "vo0kashu":"https://owcdn.net/img/67826114df9ea.png",
  "vora":"https://owcdn.net/img/69704e204d563.png",
  "westside":"https://owcdn.net/img/6636bf8d94177.png",
  "whzy":"https://owcdn.net/img/677fdfcb36dac.png",
  "witz":"https://owcdn.net/img/6667c1e527e4c.png",
  "wo0t":"https://owcdn.net/img/69778b5885054.png",
  "wsleo":"https://owcdn.net/img/6585b7ad2cb28.png",
  "xand":"https://owcdn.net/img/64328ac17c573.png",
  "xavi8k":"https://owcdn.net/img/6a1960983a0b5.png",
  "xenom":"https://owcdn.net/img/65a6bddfe2c3a.png",
  "xeppaa":"https://owcdn.net/img/679c223b5ed99.png",
  "xeta":"https://owcdn.net/img/63d222a2ca44c.png",
  "xeus":"https://owcdn.net/img/697ab97a4855f.png",
  "xffero":"https://owcdn.net/img/6821f77c54827.png",
  "xross":"https://owcdn.net/img/69d5f8a5ee90d.png",
  "yay":"https://owcdn.net/img/67b5552720305.png",
  "yetujey":"https://owcdn.net/img/697ab948ca75e.png",
  "yosemite":"https://owcdn.net/img/6780cc7ef001a.png",
  "yuicaw":"https://owcdn.net/img/677d1d79e76fc.png",
  "zeek":"https://owcdn.net/img/68644db3bfd7d.png",
  "zekken":"https://owcdn.net/img/69742b2cdd6c3.png",
  "zellsis":"https://owcdn.net/img/671b20fca8019.png",
  "zest":"https://owcdn.net/img/63eba27ae8542.png",
  "zhe":"https://owcdn.net/img/6739e1d4086dd.png",
  "zmjjkk":"https://owcdn.net/img/677fe40edf9da.png",
  "zombs":"https://owcdn.net/img/6399aa246e538.png",
  "zyppan":"https://owcdn.net/img/69a8bfacbffc8.png",
  "will":"https://liquipedia.net/commons/images/thumb/8/81/100_Thieves_Will_at_the_VALORANT_Champions_2022.jpg/240px-100_Thieves_Will_at_the_VALORANT_Champions_2022.jpg",
  "santagolf":"https://liquipedia.net/commons/images/thumb/c/c9/ChAlalala_2021.jpg/240px-ChAlalala_2021.jpg",
  "superbuss":"https://liquipedia.net/commons/images/thumb/4/49/SuperBuss_at_VCT_2023_Pacific_League.jpg/240px-SuperBuss_at_VCT_2023_Pacific_League.jpg",
  "brawk":"https://liquipedia.net/commons/images/thumb/f/f2/NRG_brawk_with_the_Valorant_Champions_trophy.jpg/240px-NRG_brawk_with_the_Valorant_Champions_trophy.jpg",
  "surf":"https://liquipedia.net/commons/images/thumb/f/f0/XERXIA_Surf_at_Masters_Reykjavik_2022.jpg/240px-XERXIA_Surf_at_Masters_Reykjavik_2022.jpg",
  "noman":"https://liquipedia.net/commons/images/thumb/3/3c/NoMan_at_VALORANT_Masters_Santiago_2026.jpg/240px-NoMan_at_VALORANT_Masters_Santiago_2026.jpg",
  "demon1":"https://liquipedia.net/commons/images/thumb/a/af/ENVY_Demon1_at_VCT_2026_Americas_Stage_2.jpg/240px-ENVY_Demon1_at_VCT_2026_Americas_Stage_2.jpg",
  "spikezin":"https://liquipedia.net/commons/images/thumb/d/d6/LEV_spikeziN_at_VALORANT_Masters_London_2026.jpg/240px-LEV_spikeziN_at_VALORANT_Masters_London_2026.jpg",
  "splash":"https://liquipedia.net/commons/images/thumb/b/b3/TYLOO_Splash_at_VCT_Champions_2026.jpg/240px-TYLOO_Splash_at_VCT_Champions_2026.jpg",
  "ara":"https://liquipedia.net/commons/images/thumb/8/8a/GX_Ara_at_VCT_EMEA_Kickoff_2026.jpg/240px-GX_Ara_at_VCT_EMEA_Kickoff_2026.jpg",
  "gsr":"https://liquipedia.net/commons/images/thumb/e/e1/Liquid_GST_at_VCT_Champions_2026.jpg/240px-Liquid_GST_at_VCT_Champions_2026.jpg",
  "s0pp":"https://liquipedia.net/commons/images/thumb/e/ed/FUT_s0pp_at_Valorant_Champions_2026.jpg/240px-FUT_s0pp_at_Valorant_Champions_2026.jpg",
  "akeman":"https://liquipedia.net/commons/images/thumb/8/89/DRG_Akeman_at_Valorant_Champions_2025.jpg/240px-DRG_Akeman_at_Valorant_Champions_2025.jpg",
  "koshmaras":"https://liquipedia.net/commons/images/thumb/0/00/TH_Koshmaras_at_VCT_EMEA_Stage_1_2026.jpg/240px-TH_Koshmaras_at_VCT_EMEA_Stage_1_2026.jpg",
  "erv":"https://liquipedia.net/commons/images/thumb/3/35/TYLOO_Erv_at_VCT_Champions_2026.jpg/240px-TYLOO_Erv_at_VCT_Champions_2026.jpg",
  "crownfisher":"https://liquipedia.net/commons/images/thumb/a/ae/JD_crownfisher_at_VCT_Champions_2026.jpg/240px-JD_crownfisher_at_VCT_Champions_2026.jpg"
};
