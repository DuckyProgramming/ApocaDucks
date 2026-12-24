class projectile{
    constructor(layer,x,y,type,direction,id,damage,time,crit,index,args=[]){
        this.layer=layer
        this.position={x:x,y:y}
        this.type=type
        this.direction=direction
        this.id=id
        this.damage=damage
		this.crit=crit
		this.index=index
        this.width=2
        this.height=2
		this.exploded=false
		this.previous={position:{x:this.position.x,y:this.position.y}}
		this.projectileIndex=game.projectileIndex
		game.projectileIndex++
		this.rules=types.rules.projectile[this.type]
		this.classification={bullet:false,drone:false,partisan:false,flame:false}
		this.travel=0
		this.stop=false
        this.remove=false
        this.active=true
		this.forceDisplay=false
		this.fort=false
		this.direct=-1
		this.stun=0
		this.subWeapon=2
		if(game.hitscan){
			this.divergence=0
			switch(this.type){
				case 1: case 4: case 9: case 10: case 11: case 12: case 13: case 14: case 18: case 19:
				case 20: case 24: case 36: case 38: case 39: case 43: case 44: case 49: case 50: case 57:
				case 59: case 63: case 67: case 72: case 82: case 84: case 87: case 88: case 90: case 94:
				case 99: case 100: case 105: case 112: case 151: case 155: case 175: case 186: case 188: case 202:
				case 212: case 217: case 218: case 219: case 225: case 231: case 232: case 241: case 249: case 251:
				case 273: case 281: case 298: case 317: case 322: case 324: case 325: case 327: case 331: case 332:
				case 338: case 339: case 340: case 341: case 343: case 345: case 346: case 347: case 348: case 350:
				case 355: case 357: case 361: case 364: case 380: case 381: case 382: case 396: case 403: case 407:
				case 408: case 409: case 418: case 419: case 421: case 423: case 428: case 429: case 434: case 436:
				case 440: case 441: case 442: case 454: case 456: case 459: case 460: case 461: case 465: case 492:
				case 502: case 503: case 504: case 557:
					this.time=random(time,time*2)
					this.hitscanConvert=true
					this.prevType=this.type
					this.prevSpeed=random(6,8)
					this.type=477
				break
				case 342:
					this.time=random(time,time*2)
					this.hitscanConvert=true
					this.prevType=this.type
					this.prevSpeed=random(6,8)
					this.type=477
					this.divergence=1
				break
				case 517:
					this.time=time*2
					this.hitscanConvert=true
					this.prevType=this.type
					this.prevSpeed=8
					this.type=477
					this.divergence=1
				break
				case 341:
					this.type=478
				break
			}
		}
		let size
		switch(this.type){
			case 1: case 4: case 9: case 10: case 11: case 12: case 13: case 14: case 18: case 19:
			case 20: case 24: case 36: case 38: case 39: case 43: case 44: case 49: case 50: case 57:
			case 59: case 63: case 67: case 72: case 82: case 84: case 87: case 88: case 90: case 94:
			case 99: case 100: case 105: case 112: case 151: case 155: case 175: case 186: case 188: case 202:
			case 212: case 217: case 218: case 219: case 225: case 231: case 232: case 241: case 249: case 251:
			case 273: case 281: case 298: case 317: case 322: case 324: case 325: case 327: case 331: case 332:
			case 338: case 339: case 340: case 341: case 343: case 345: case 346: case 347: case 348: case 350:
			case 355: case 357: case 361: case 364: case 380: case 381: case 382: case 396: case 403: case 407:
			case 408: case 409: case 418: case 419: case 421: case 423: case 428: case 429: case 434: case 436:
			case 440: case 441: case 442: case 454: case 456: case 459: case 460: case 461: case 465: case 492:
			case 502: case 503: case 504: case 557:
				this.speed=random(6,8)
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
			break
			case 2: case 16: case 21: case 22: case 27: case 32: case 45: case 48: case 55: case 66:
			case 78: case 86: case 101: case 187: case 213: case 266: case 279: case 308: case 313: case 351:
			case 362: case 378: case 379: case 430: case 445: case 489: case 524: case 537: case 565:
				this.speed=5
				this.time=time
			break
			case 3: case 153: case 377: case 471:
				this.speed=0
				this.time=time
			break
			case 5: case 8: case 29: case 30: case 35: case 51: case 60: case 61: case 65: case 68:
			case 69: case 70: case 73: case 83: case 95: case 97: case 98: case 102: case 104: case 106:
			case 107: case 110: case 111: case 113: case 114: case 115: case 116: case 117: case 118: case 119:
			case 120: case 121: case 122: case 123: case 124: case 128: case 129: case 131: case 132: case 134:
			case 135: case 136: case 137: case 138: case 139: case 140: case 141: case 142: case 143: case 144:
			case 145: case 146: case 156: case 157: case 158: case 159: case 160: case 161: case 162: case 163:
			case 164: case 165: case 166: case 168: case 169: case 170: case 171: case 172: case 177: case 178:
			case 179: case 180: case 181: case 182: case 183: case 184: case 200: case 201: case 205: case 206:
			case 209: case 210: case 211: case 216: case 220: case 221: case 224: case 226: case 227: case 228:
			case 233: case 235: case 240: case 243: case 245: case 246: case 247: case 248: case 250: case 252:
			case 259: case 260: case 261: case 263: case 264: case 267: case 268: case 271: case 272: case 277:
			case 282: case 283: case 284: case 286: case 292: case 293: case 295: case 301: case 303: case 304:
			case 305: case 311: case 312: case 314: case 315: case 318: case 323: case 326: case 328: case 329:
			case 344: case 349: case 353: case 356: case 360: case 368: case 372: case 373: case 375: case 376:
			case 389: case 390: case 391: case 392: case 402: case 404: case 413: case 417: case 425: case 435:
			case 437: case 438: case 447: case 448: case 450: case 457: case 458: case 462: case 463: case 464:
			case 474: case 475: case 484: case 490: case 493: case 495: case 496: case 499: case 500: case 501:
			case 508: case 509: case 512: case 514: case 515: case 518: case 519: case 520: case 525: case 526:
			case 527: case 536: case 538: case 568: case 569:
				this.classification.partisan=true
				size=this.type==97||this.type==134||this.type==138||this.type==162||this.type==163||this.type==164||this.type==165||this.type==233||this.type==243||this.type==252||
					this.type==259||this.type==268||this.type==283||this.type==301||this.type==303||this.type==437||this.type==499?16:
					this.type==118||this.type==122||this.type==123||this.type==128||this.type==129||this.type==137||this.type==140||this.type==141||this.type==142||this.type==144||
					this.type==157||this.type==171||this.type==249||this.type==260||this.type==261||this.type==272||this.type==328||this.type==356||this.type==373||this.type==402||
					this.type==501||this.type==525?8:
					4
				this.width=size
				this.height=size
				this.speed=
					this.type==389?4+min(6,time/30):
					this.type==376||this.type==463||this.type==464||this.type==493||this.type==501||this.type==520?10:
					this.type==356?8:
					this.type==344||this.type==360||this.type==538?12:
					this.type==210?0:
					this.type==209?random(8,10):
					this.type==447?6.6:
					this.type==474||this.type==475||this.type==484||this.type==512||this.type==518||this.type==569?15:
					this.type==120||this.type==177||this.type==178||this.type==179||this.type==182|this.type==183|this.type==227||this.type==271||this.type==318?1:
					this.type==490||this.type==495||this.type==496||this.type==500||this.type==536?random(2,6):
					//this.type==499?random(4,6):
					this.type==499?random(3,5):
					this.type==525?7.2:
					this.type==527?6+min(6,time/30):
					6
				this.bounces=0
				this.bounceTimer=0
				this.time=time*(this.id==0?0.6:1)
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)-
					(
						this.type==474||this.type==475||this.type==484||this.type==512||this.type==518||this.type==538||this.type==569?3:
						this.type==68||this.type==132||this.type==134||this.type==135||this.type==136||this.type==169||this.type==170||this.type==206||this.type==210||this.type==233||
						this.type==240||this.type==283||this.type==301||this.type==311||this.type==312||this.type==376||this.type==437||this.type==463||this.type==464||this.type==490||
						this.type==495||this.type==496||this.type==499||this.type==500||this.type==520||this.type==536?0:
						this.type==344||this.type==404||this.type==447||this.type==493?5:
						4
					)
				}
				this.goal=-1
				switch(this.type){
					case 135: case 136: case 169: case 170: case 311: case 312: case 463: case 464:
						this.effectiveDirection=this.direction
						this.twistMult=1
					break
					case 120: case 177: case 178: case 179: case 180:
					case 182: case 183: case 210: case 227: case 271:
					case 318:
						this.spin=random(-2,2)
						if(this.type==271){
							this.visible=1
						}
					break
					case 145: case 315: case 515:
						this.target=args[0]
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].projectileIndex==this.target){
								this.goal=a
							}
						}
						this.classification.drone=true
						this.aggro=false
						this.orbit=35
						this.offset=direction
					break
					case 111: case 118: case 119: case 121: case 122:
					case 123: case 124: case 128: case 129: case 132:
					case 134: case 137: case 138: case 139: case 140:
					case 141: case 142: case 143: case 144: case 157:
					case 158: case 159: case 160: case 161: case 162:
					case 163: case 164: case 165: case 168: case 171:
					case 172: case 184: case 200: case 211: case 233:
					case 248: case 252: case 259: case 260: case 261:
					case 268: case 272: case 283: case 295: case 301:
					case 328: case 373: case 404: case 437:
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].index==this.index&&!entities.players[a].sidekick){
								this.goal=a
							}
						}
						this.classification.drone=true
						this.aggro=false
						this.goalIndex=0
						this.orbit=this.type==128?random(15,25):random(25,35)
						this.offset=random(0,360)
						if(this.type==172){
							this.chase=0
						}else if(this.type==373){
							this.radius=random(15,25)
						}else if(this.type==404){
							this.bumpTime=5
						}
					break
					case 119: case 121: case 132: case 200:
						this.speed=random(8,10)
					break
					case 144:
						for(let b=0,lb=3;b<lb;b++){
							this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,145,this.direction+b*120,this.id,this.damage/2,time,this.crit,this.index,[this.projectileIndex]))
						}
					break
					case 261:
						this.radius=random(15,25)
					break
					case 404:
						this.past=[
							[this.position.x,this.position.y],
							[this.position.x,this.position.y],
							[this.position.x,this.position.y],
							[this.position.x,this.position.y],
							[this.position.x,this.position.y],
							[this.position.x,this.position.y]
						]
						this.attack=0
						this.attackTimer=0
					break
					case 113: case 114: case 115: case 116: case 117:
					case 146: case 156: case 181: case 205: case 206:
					case 209: case 201: case 216: case 220: case 221:
					case 243: case 245: case 246: case 247: case 250:
					case 263: case 284: case 286: case 304: case 314:
					case 323: case 329: case 349: case 360: case 368:
					case 372: case 375: case 392: case 417: case 435:
					case 438: case 448: case 509: case 514: case 519:
					case 538: case 568:
						//this.classification.trap=true
						this.stopAnim=1
						this.stopPlane=0
						this.det=0
						this.autoDet=false
						if(this.type==117||this.type==245||this.type==246||this.type==247){
							this.ammo=this.type==245?20:10
						}else if(this.type==221){
							this.targets=[]
						}else if(this.type==263){
							this.bounces=0
							this.bounceTimer=0
						}else if(this.type==372){
							this.delay=0
						}else if(this.type==375||this.type==519){
							this.fail=false
						}else if(this.type==417){
							this.dets=2
							this.detTimer=0
						}
					break
					case 228:
						this.explosion=0
					break
					case 235:
						this.velocity.x*=random(0.625,1.6)
						this.velocity.y*=random(0.5,2)
					break
					case 376:
						this.threshold=floor(random(2,5))
						this.fail=false
					break
					case 402:
						this.hitting=0
					break
					case 413: case 462: case 525:
						this.detTime=0
					break
					case 496:
						this.forceDisplay=true
					break
				}
				if(this.rules.stickybomb){
					this.detTick=this.type==349||this.type==368||this.type==372||this.type==392||this.type==417||this.type==435||this.type==448||this.type==509||this.type==538?30:60
					if(this.type==509){
						this.width*=0.75
						this.height*=0.75
					}else{
						this.width*=1.25
						this.height*=1.25
					}
					this.launch=false
					//let lim=this.type==392?9:this.type==372?10:this.type==368?3:8
					let lim=this.type==392||this.type==509?9:this.type==372?10:this.type==368?3:4
					let ct=0
					for(let a=0,la=entities.projectiles.length;a<la;a++){
						if(entities.projectiles[la-1-a].type==this.type&&entities.projectiles[la-1-a].index==this.index){
							ct++
							if(ct>=lim){
								entities.projectiles[la-1-a].active=false
								if(this.type==372||entities.projectiles[la-1-a].timer<entities.projectiles[la-1-a].detTick){
									entities.projectiles[la-1-a].fail=true
								}else{
									entities.projectiles[la-1-a].explode()
								}
							}
						}
					}
				}
			break
			case 6: case 33: case 79: case 81: case 109: case 152: case 189: case 321: case 386: case 387:
			case 388: case 422:
				this.speed=random(3,5)
				this.time=random(time,time*2)
				this.width*=4
				this.height*=4
				this.classification.flame=true
			break
			case 7: case 23: case 37: case 40: case 46: case 76: case 77:
				this.width*=5
				this.height*=5
				this.speed=time/4
				this.time=5
			break
			case 15: case 74: case 75: case 222: case 223: case 287: case 288: case 371: case 449: case 479:
				this.speed=random(3,5)*1.25
				this.time=random(time,time*2)
				this.width*=4
				this.height*=4
				this.classification.flame=true
			break
			case 17:
				this.width=6
				this.height=6
				this.speed=9
				this.time=time*(this.id==0?0.6:1)
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)-4}
			break
			case 25:
				this.width*=15
				this.height*=15
				this.speed=time/4
				this.time=15
			break
			case 26: case 53: case 54: case 58: case 307: case 506:
				this.speed=3
				this.time=time
			break
			case 28: case 359: case 366: case 383: case 412: case 431: case 473: case 485: case 521: case 542:
				size=this.type==485||this.type==542?6:2
				this.width=size
				this.height=size
				this.speed=this.type==485||this.type==542?8:this.type==366?12:10
				this.time=time*(this.id==0?0.6:1)
				this.bounces=0
				this.bounceTimer=0
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)-(this.type==542?6:this.type==366?3:4)}
				if(this.type==366){
					this.travel=0
				}
			break
			case 31: case 47: case 56: case 64: case 507:
				this.speed=2
				this.time=time*2
			break
			case 34: case 42: case 176:
				this.width=3
				this.height=3
				this.speed=this.type==176?11:7
				this.bounces=0
				this.time=time*(this.id==0?0.6:1)
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)-4}
			break
			case 41:
				this.speed=7
				this.time=time
			break
			case 52:
				this.width=4
				this.height=4
				this.speed=3.6
				this.bounces=0
				this.time=time*(this.id==0?0.6:1)
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)-4}
			break
			case 62:
				this.width=3
				this.height=3
				this.speed=4.2
				this.bounces=0
				this.time=time*(this.id==0?0.6:1)
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)-4}
			break
			case 71:
				this.speed=random(6,8.75)
				this.time=random(time,time*2)
			break
			case 80: case 85: case 215: case 337:
				this.speed=1.5
				this.time=time
			break
			case 89: case 103: case 193: case 194: case 195: case 270: case 297: case 310: case 330: case 433:
			case 481:
				this.speed=0
				this.time=time
				this.width*=60
				this.height*=60
				this.shocks=[]
				if(this.type==330){
					for(let b=0,lb=6;b<lb;b++){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,145,this.direction+360*b/lb,this.id,this.damage*120,time,this.crit,this.index,[this.projectileIndex]))
					}
				}
			break
			case 91: case 92: case 93: case 96: case 108: case 208: case 237: case 238: case 239: case 275:
			case 302:
				this.velocity={x:0,y:0}
				this.speed=5
				this.spin=0
				this.time=time
				this.hit=[]
				this.trigger=0
				this.bounces=0
				this.width=this.type==108?12:16
				this.height=this.type==108?12:16
				this.velocity.x=this.speed*lsin(this.direction)
				this.velocity.y=-this.speed*lcos(this.direction)
			break
			case 125: case 126: case 127: case 130: case 154: case 185: case 236: case 278: case 299:
				this.speed=2
				this.time=time
				this.width*=8
				this.height*=8
				if(this.type==299){
					for(let b=0,lb=8;b<lb;b++){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,145,this.direction+b*45,this.id,this.damage/8,time,this.crit,this.index,[this.projectileIndex]))
					}
				}
			break
			case 133: case 148: case 149: case 230: case 262: case 320: case 539:
				this.speed=2
				this.time=time
			break
			case 147: case 244: case 258: case 285: case 289: case 290: case 291: case 296: case 410: case 453:
			case 549:
				this.speed=16
				this.time=time
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)*(this.type==291?-1:1)}
				if(this.type==296){
					this.hit=[]
				}else if(this.type==453){
					this.width*=2
					this.height*=2
				}
			break
			case 150:
				this.speed=random(8,10)
				this.time=time
			break
			case 167:
				this.speed=6
				this.time=time
			break
			case 173: case 196: case 197: case 199: case 234: case 253: case 254: case 269: case 274: case 294:
			case 309: case 439: case 497:
				this.speed=3
				this.time=time
				this.width*=4
				this.height*=4
			break
			case 174:
				this.speed=4
				this.time=time
				this.width*=2
				this.height*=2
			break
			case 190: case 191: case 214: case 255: case 256: case 257: case 265: case 300: case 358: case 363:
			case 365: case 400: case 406: case 415: case 426: case 446: case 455: case 470: case 477: case 478:
			case 486: case 487: case 488: case 491: case 522: case 550: case 551: case 552: case 553: case 554:
			case 555: case 556: case 564:
				if(this.divergence==undefined){
					this.divergence=0
				}
				this.forceDisplay=true
				this.time=time
				this.speed=0.5
				if(this.type==477||this.type==478){
					this.transverse=this.prevSpeed
					if(!this.hitscanConvert){
						this.time=random(time,time*2)
					}
				}
				this.extent=this.type==363||this.type==400||this.type==415||this.type==426||this.type==455||this.type==486||this.type==487||this.type==488||this.type==491||this.type==522?80:
					//this.type==491?100:
					this.type==564?240:
					this.type==365?400:
					this.type==477||this.type==478?this.transverse*this.time*4:
					2400
				let extend={x:this.position.x+lsin(this.direction)*this.extent,y:this.position.y-lcos(this.direction)*this.extent}
				for(let a=0,la=entities.walls.length;a<la;a++){
					for(let b=0,lb=entities.walls[a].length;b<lb;b++){
						if(entities.walls[a][b].standard||entities.walls[a][b].type==59||entities.walls[a][b].type==60){
							let c=entities.walls[a][b]
							for(let d=0,ld=c.boundary.length;d<ld;d++){
								for(let e=0,le=c.boundary[d].length;e<le;e++){
									if(intersect(this.position,extend,c.boundary[d][e][0],c.boundary[d][e][1])){
										let point=intersectKey(this.position,extend,c.boundary[d][e][0],c.boundary[d][e][1])
										if(dist(this.position.x,this.position.y,point.x,point.y)<this.extent){
											/*print(this.position,extend,c.boundary[d][e][0],c.boundary[d][e][1],point)
											c.displayBound(graphics.main[0])*/
											this.extent=dist(this.position.x,this.position.y,point.x,point.y)
											extend={x:this.position.x+lsin(this.direction)*this.extent,y:this.position.y-lcos(this.direction)*this.extent}
										}
									}
								}
							}
						}
					}
				}
				/*print(this.extent)
				displayMain(graphics.main)
				noLoop()*/
				for(let a=0,la=entities.players.length;a<la;a++){
					let c=entities.players[a]
					if(this.canHit(c)){
						let bound=[
							[
								{x:c.position.x-c.width/2-this.divergence,y:c.position.y-c.height/2-this.divergence},
								{x:c.position.x+c.width/2+this.divergence,y:c.position.y-c.height/2-this.divergence},
							],[
								{x:c.position.x-c.width/2-this.divergence,y:c.position.y+c.height/2+this.divergence},
								{x:c.position.x+c.width/2+this.divergence,y:c.position.y+c.height/2+this.divergence},
							],[
								{x:c.position.x-c.width/2-this.divergence,y:c.position.y-c.height/2-this.divergence},
								{x:c.position.x-c.width/2-this.divergence,y:c.position.y+c.height/2+this.divergence},
							],[
								{x:c.position.x+c.width/2+this.divergence,y:c.position.y-c.height/2-this.divergence},
								{x:c.position.x+c.width/2+this.divergence,y:c.position.y+c.height/2+this.divergence},
							],
						]
						for(let b=0,lb=bound.length;b<lb;b++){
							if(intersect(this.position,extend,bound[b][0],bound[b][1])){
								let point=intersectKey(this.position,extend,bound[b][0],bound[b][1])
								if(dist(this.position.x,this.position.y,point.x,point.y)<this.extent){
									this.extent=dist(this.position.x,this.position.y,point.x,point.y)
									extend={x:this.position.x+lsin(this.direction)*this.extent,y:this.position.y-lcos(this.direction)*this.extent}
									switch(this.type){
										case 555:
											c.takeDamage(this.damage)
											c.die.killer=this.index
											c.die.projectile=this
											c.collect.time=game.collect
											//c.collect.time=450
										break
									}
								}
							}
						}
					}
				}
				if(this.type!=555){
					this.hit=false
					for(let a=0,la=entities.players.length;a<la;a++){
						let c=entities.players[a]
						if(this.canHit(c)){
							let bound=[
								[
									{x:c.position.x-c.width/2-this.divergence,y:c.position.y-c.height/2-this.divergence},
									{x:c.position.x+c.width/2+this.divergence,y:c.position.y-c.height/2-this.divergence},
								],[
									{x:c.position.x-c.width/2-this.divergence,y:c.position.y+c.height/2+this.divergence},
									{x:c.position.x+c.width/2+this.divergence,y:c.position.y+c.height/2+this.divergence},
								],[
									{x:c.position.x-c.width/2-this.divergence,y:c.position.y-c.height/2-this.divergence},
									{x:c.position.x-c.width/2-this.divergence,y:c.position.y+c.height/2+this.divergence},
								],[
									{x:c.position.x+c.width/2+this.divergence,y:c.position.y-c.height/2-this.divergence},
									{x:c.position.x+c.width/2+this.divergence,y:c.position.y+c.height/2+this.divergence},
								],
							]
							for(let b=0,lb=bound.length;b<lb;b++){
								if(intersect(this.position,extend,bound[b][0],bound[b][1])){
									let point=intersectKey(this.position,extend,bound[b][0],bound[b][1])
									if(dist(this.position.x,this.position.y,point.x,point.y)==this.extent){
										this.hit=true
										if(this.crit==1){
											this.damage*=2.5
										}
										if(this.hitscanConvert){
											this.timer=this.extent/4/this.transverse
											let type=this.type
											this.type=this.prevType
											this.speed=this.prevSpeed
											this.travel=this.extent
											this.base={
												time:this.time,damage:this.damage,speed:this.speed,
												index:this.index,id:this.id,
												position:{x:this.position.x,y:this.position.y}
											}
											this.hitPlayer(c)
											this.type=type
										//}else if(this.type!=550){
										}else if(this.type==550){
											if(floor(random(0,10))==0){
												c.manage[1]=true
											}
										}else if(this.type==564){
											if(!c.immune()){
												//c.vulnerableTime=max(c.vulnerableTime,60)
												c.vulnerableTime=max(c.vulnerableTime,120)
											}
										}else{
											switch(this.type){
												case 406:
													this.damage*=(this.crit?2.5:1)*constrain(0.25+0.75*this.extent/500,0.5,1)*constrain(1.375-this.extent/400,1,1.25)*constrain(2-this.extent/1000,0.4,1)
													c.takeDamage(this.damage)
												break
												case 415:
													c.takeDamage(this.damage*(c.fort?2:1)*constrain(1.8-this.extent/1500,0.2,1))
												break
												case 455:
													if(c.id==this.id){
														c.life=min(max(c.life,c.base.life),c.life+this.damage)
														c.defendBuff=max(c.defendBuff,120)
													}else{
														c.takeDamage(this.damage*constrain(1.8-this.extent/1500,0.2,1))
													}
													this.remove=true
												break
												case 477: case 486: case 487: case 491:
													c.takeDamage(this.damage)
												break
												case 478:
													c.takeDamage(this.damage*max(1,1.2-this.extent/4/this.transverse*0.025))
												break
												case 488:
													//c.takeDamage(this.damage*(c.fort||c.construct||c.rules.tank?5:1))
													c.takeDamage(this.damage*(c.fort||c.construct||c.rules.tank?2:1))
												break
												case 551: case 556:
													c.takeDamage(this.damage)
												break
												case 552:
													c.takeDamage(this.damage)
													c.knockback(16,this.direction,1,1)
													c.knockbackForce(4,this.direction,1,1)
													c.stuckTime=max(c.stuckTime,5)
												break
												case 553:
													c.takeDamage(this.damage)
													if(c.life<=0&&(c.playerData.sizeBuff>1||c.id>0)){
														for(let d=0,ld=entities.players.length;d<ld;d++){
															if(entities.players[d].index==this.index){
																entities.players[d].critBuff=max(entities.players[d].critBuff,150)
															}
														}
													}
												break
												case 554:
													c.takeDamage(this.damage)
													if(!c.immune()){
														c.vulnerableTime=max(c.vulnerableTime,240)
													}
												break
												default:
													c.takeDamage(this.damage*constrain(1.8-this.extent/1500,0.2,1))
												break
											}
											c.die.killer=this.index
											c.die.projectile=this
											c.collect.time=game.collect
											//c.collect.time=450
											if(this.type==190&&!c.immune()){
												c.chillTime=max(c.chillTime,3600)
											}else if(this.type==256){
												this.addProjectile(new projectile(this.layer,point.x,point.y,6,random(0,360),this.id,this.damage,10,this.crit,this.index))
											}else if(this.type==257){
												c.shrinkTime=max(c.shrinkTime+4,120)
											}else if(this.type==265&&!c.fort){
												c.stunTime=5
											}else if(this.type==300){
												c.knockback(this.speed*3,this.direction,1,1)
											}else if(this.type==363){
												c.velocity.x*=0.5
												c.knockback(this.speed*20,this.direction,1,1)
												c.knockbackForce(this.speed*3,this.direction,1,1)
												//c.stuckTime=max(c.stuckTime,15)
												c.stuckTime=max(c.stuckTime,10)
												this.remove=true
											}else if(this.type==365&&!c.fort){
												entities.players[b].dizzyTime=max(entities.players[b].dizzyTime,25)
											}else if(this.type==400){
												c.velocity.x*=0.5
												c.knockback(this.speed*10,this.direction,1,1)
												c.knockbackForce(this.speed*2,this.direction,1,1)
												if(!c.immune()){
													c.stuckTime=max(c.stuckTime,10)
													c.vulnerableTime=max(c.vulnerableTime,240)
												}
												this.remove=true
											}else if(this.type==415){
												c.velocity.x*=0.5
												c.knockback(this.speed*10,this.direction,1,1)
												c.knockbackForce(this.speed*2,this.direction,1,1)
												for(let d=0,ld=entities.players.length;d<ld;d++){
													if(entities.players[d].index==this.index){
														entities.players[d].speedBuff=max(entities.players[d].speedBuff,300)
													}
												}
												this.remove=true
											}else if(this.type==426){
												c.velocity.x*=0.5
												c.knockback(this.speed*10,this.direction,1,1)
												c.knockbackForce(this.speed*2,this.direction,1,1)
												for(let d=0,ld=entities.players.length;d<ld;d++){
													if(entities.players[d].index==this.index&&!entities.players[d].fort){
														entities.players[d].life=max(entities.players[d].life,min(entities.players[d].base.life*2,entities.players[d].life+entities.players[d].base.life*0.125))
													}
												}
												this.remove=true
											}/*else if(this.type==455){
												if(c.id==this.id){
													c.life=min(max(c.life,c.base.life),c.life+this.damage)
													c.defendBuff=max(c.defendBuff,120)
												}
												this.remove=true
											}*/else if(this.type==446){
												for(let d=0,ld=entities.players.length;d<ld;d++){
													if(entities.players[d].builder==this.index&&entities.players[d].construct){
														//entities.players[d].weaponData.cooldown=0
														entities.players[d].weapon.cooldown=0
														entities.players[d].weapon.ammo=entities.players[d].weaponData.ammo
														entities.players[d].weapon.reloading=false
														entities.players[d].hasteBuff=max(entities.players[d].hasteBuff,120)
														entities.players[d].assort.autoTarget=[c]
													}
												}
											}else if(this.type==470){
												if(!c.immune()){
													c.critBuff=max(c.critBuff,120)
													c.DOT.damage+=this.damage/600
													c.DOT.active=max(c.DOT.active,120)
													c.DOT.inflictor=this
													c.vulnerableTime=max(c.vulnerableTime,120)
												}
											}else if(this.type==486){
												c.velocity.x*=0.5
												c.knockback(this.speed*10,this.direction,1,1)
												c.knockbackForce(this.speed*2,this.direction,1,1)
												if(!c.immune()){
													c.stuckTime=max(c.stuckTime,10)
													c.vulnerableTime=max(c.vulnerableTime,240)
												}
												for(let d=0,ld=entities.players.length;d<ld;d++){
													if(entities.players[d].index==this.index){
														entities.players[d].speedBuff=max(entities.players[d].speedBuff,60)
													}
												}
												this.remove=true
											}else if(this.type==488){
												c.velocity.x*=0.5
												c.knockback(this.speed*10,this.direction,1,1)
												c.knockbackForce(this.speed*2,this.direction,1,1)
												if(!c.immune()){
													c.dizzyTime=max(c.dizzyTime,30)
												}
												this.remove=true
											}else if(this.type==491){
												this.remove=true
											}else if(this.type==522){
												c.velocity.x*=0.5
												c.knockback(this.speed*10,this.direction,1,1)
												c.knockbackForce(this.speed*2,this.direction,1,1)
												for(let d=0,ld=entities.players.length;d<ld;d++){
													if(entities.players[d].index==this.index&&!entities.players[d].fort){
														//entities.players[d].life=max(entities.players[d].life,min(entities.players[d].base.life*2,entities.players[d].life+entities.players[d].base.life*0.125))
														entities.players[d].collect.time=0
													}
												}
												this.remove=true
											}
										}
									}
								}
							}
						}
					}
				}
				if(this.type!=550){
					for(let a=0,la=entities.projectiles.length;a<la;a++){
						if(entities.projectiles[a].rules.stickybomb){
							let c=entities.projectiles[a]
							if(intersect(this.position,extend,
								{x:c.position.x-c.width*0.6,y:c.position.y-c.height*0.6},
								{x:c.position.x+c.width*0.6,y:c.position.y+c.height*0.6}
							)){
								c.active=false
								c.fail=true
							}
							if(intersect(this.position,extend,
								{x:c.position.x-c.width*0.6,y:c.position.y+c.height*0.6},
								{x:c.position.x+c.width*0.6,y:c.position.y-c.height*0.6}
							)){
								c.active=false
								c.fail=true
							}
						}
					}
				}
				this.fade=1
				for(let c=0,lc=game.gaming;c<lc;c++){
					this.display(graphics.main[c])
				}
				switch(this.type){
					case 406:
						if(!this.hit){
							this.damage*=(this.crit?2.5:1)*constrain(0.25+0.75*this.extent/500,0.5,1)*constrain(1.375-this.extent/400,1,1.25)*constrain(2-this.extent/1000,0.4,1)
						}
						this.position.x+=lsin(this.direction)*this.extent
						this.position.y-=lcos(this.direction)*this.extent
						this.explode()
						this.position.x-=lsin(this.direction)*this.extent
						this.position.y+=lcos(this.direction)*this.extent
					break
					case 477: case 478:
						this.deviation=random(40,100)
					break
				}
			break
			case 192:
				this.speed=2
				this.time=time
				this.width*=8
				this.height*=8
				this.hit=[]
			break
			case 198:
				this.speed=3
				this.time=time
				this.width*=3
				this.height*=3
			break
			case 203: case 207: case 306: case 420: case 432: case 480: case 541:
				this.speed=random(6,8)
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.hit=[]
			break
			case 204:
				this.velocity={x:0,y:0}
				this.speed=6
				this.spin=0
				this.time=time
				this.hit=[]
				this.trigger=0
				this.bounces=0
				this.width=this.type==108?12:16
				this.height=this.type==108?12:16
				this.velocity.x=this.speed*lsin(this.direction)
				this.velocity.y=-this.speed*lcos(this.direction)
				this.visible=1
			break
			case 229:
				this.speed=1.5
				this.time=time
			break
			case 242:
				this.speed=1.5
				this.time=time
			break
			case 276:
				this.speed=random(6,9)
				this.time=random(time,time*2)
				this.width*=2
				this.height*=2
				this.classification.flame=true
			break
			case 280: case 316:
				this.speed=4
				this.angularVelocity=0
				this.time=time
			break
			case 319:
				this.speed=random(6,9.75)
				this.time=random(time,time*2)
				this.width*=4
				this.height*=4
				this.classification.flame=true
			break
			case 333:
				this.speed=2
				this.time=time
				this.width*=4
				this.height*=4
			break
			case 334:
				this.speed=4
				this.time=time
				this.width*=4
				this.height*=4
			break
			case 335:
				this.speed=random(4,6.5)
				this.time=999
				this.width*=24
				this.height*=24
			break
			case 336:
				this.speed=random(6,7)
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
				this.width*=2
				this.height*=2
			break
			case 342:
				this.speed=random(6,8)
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
				this.width*=1.5
				this.height*=1.5
			break
			case 352:
				this.speed=3.5
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
			break
			case 354:
				this.speed=2.75
				this.time=time
				this.width*=3
				this.height*=3
			break
			case 367:
				this.width=3
				this.height=4.5
				this.speed=24
				this.bounces=0
				this.time=time*(this.id==0?0.6:1)
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)}
			break
			case 369:
				this.color=random(0,1)
				this.speed=random(2.4,4)
				this.time=random(time,time*1.5)
			break
			case 370: case 469:
				this.speed=5
				this.time=time
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)}
			break
			case 374:
				this.speed=random(4,6.5)
				this.time=random(time,time*2)
				this.color=random(0,1)
			break
			case 384:
				this.speed=9
				this.time=time
			break
			case 385:
				this.speed=5
				this.velocity={x:this.speed*lsin(this.direction),y:-this.speed*lcos(this.direction)}
				this.time=time
				this.secondary=false
				this.hitTime=0
			break
			case 398:
				this.speed=2
				this.time=time
				this.shocks=[]
			break
			case 405:
				this.time=999
				this.width*=12.5
				this.height*=12.5
			break
			case 411:
				this.speed=8
				this.time=time*2
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
			break
			case 414:
				this.speed=random(6,8)
				this.time=random(time*1.5,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
			break
			case 416: case 468: case 472:
				this.fail=false
				this.width=4.5
				this.height=4.5
				this.speed=this.type==468?15:12
				this.dets=1
				this.detTimer=0
				this.bounces=0
				this.time=time*(this.id==0?0.6:1)
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)}
			break
			case 424:
				this.speed=random(3,5)*1.5
				this.time=random(time,time*2)
				this.width*=4
				this.height*=4
				this.classification.flame=true
			break
			case 427:
				this.speed=0
				this.time=time
				this.maxWidth=this.width*60
				this.maxHeight=this.height*60
				this.scale=0
				this.width=0
				this.height=0
				this.shocks=[]
			break
			case 443:
				this.speed=random(6,8)
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
				/*this.width*=1.25
				this.height*=1.25*/
				this.width*=1.5
				this.height*=1.5
			break
			case 444:
				this.speed=2
				this.time=time
			break
			case 451: case 476: case 511:
				this.speed=random(6,8)
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
				this.hit=[]
			break
			case 452:
				this.speed=5
				this.det=0
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
			break
			case 466:
				this.speed=7
				this.time=time
			break
			case 467:
				this.speed=9
				this.time=random(time,time*2)
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
			break
			case 482: case 516: case 523: case 540:
				this.speed=8
				this.time=time
				this.rules.fast=true
			break
			case 483:
				this.speed=6
				this.time=time
				this.maxWidth=this.width*40
				this.maxHeight=this.height*40
				this.scale=0
				this.width=0
				this.height=0
				this.shocks=[]
			break
			case 494:
				this.speed=4
				this.angularVelocity=0
				this.time=time
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)-2}
			break
			case 498: case 510: case 567:
				this.classification.partisan=true
				this.speed=1
				this.time=time
				this.pivot=false
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)}
				this.initialVelocity={x:this.velocity.x,y:this.velocity.y}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.width*=2
				this.height*=2
				this.goal=-1
				this.fail=this.type==510||this.type==567
				this.drop=false
				if(this.type==567){
					this.ammo=3
					this.reload=0
					this.dropTimer=0
				}
			break
			case 505:
				this.speed=3
				this.time=time
				this.lift=floor(random(0,2))
			break
			case 513:
				this.speed=4.5
				this.time=time
				this.width*=3
				this.height*=3
			break
			case 517:
				this.speed=8
				this.time=time*2
				this.position.x+=this.speed*lsin(this.direction)
				this.position.y-=this.speed*lcos(this.direction)
				this.classification.bullet=true
				this.width*=1.5
				this.height*=1.5
			break
			case 528: case 531: case 544:
				this.speed=5
				this.velocity={x:this.speed*lsin(this.direction),y:-this.speed*lcos(this.direction)}
				this.base={velocity:{x:this.speed*lsin(this.direction),y:-this.speed*lcos(this.direction)}}
				this.time=time
				this.secondary=false
				this.hitTime=0
				this.explodeHalt={x:0,y:0,trigger:false}
			break
			case 529:
				this.speed=2
				this.time=time
				this.width*=4
				this.height*=4
			break
			case 530: case 533: case 534: case 535: case 543: case 546: case 547: case 548:
				this.speed=5
				this.velocity={x:this.speed*lsin(this.direction),y:-this.speed*lcos(this.direction)}
				this.base={velocity:{x:this.speed*lsin(this.direction),y:-this.speed*lcos(this.direction)}}
				this.time=time
			break
			case 532: case 545:
				this.speed=7
				this.velocity={x:this.speed*lsin(this.direction),y:-this.speed*lcos(this.direction)}
				this.base={velocity:{x:this.speed*lsin(this.direction),y:-this.speed*lcos(this.direction)}}
				this.time=time
			break
			case 558: case 559: case 560: case 561: case 562: case 563:
				this.width=3
				this.height=4.5
				this.speed=20
				this.bounces=0
				this.time=time*(this.id==0?0.6:1)
				this.previous={position:{x:this.position.x,y:this.position.y}}
				this.midpoint={position:{x:this.position.x,y:this.position.y}}
				this.past=[
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y],
					[this.position.x,this.position.y]
				]
				this.velocity={x:this.speed*lsin(this.direction),y:this.speed*lcos(this.direction)}
			break
			case 566:
				this.width*=15
				this.height*=15
				this.speed=time/4
				this.time=1
			break
			
		}
		this.timer=0
        this.fade=this.type==444?0:1
		this.base={
			time:this.time,damage:this.damage,speed:this.speed,
			index:this.index,id:this.id,
			position:{x:this.position.x,y:this.position.y},
			velocity:this.base==undefined?undefined:this.base.velocity
		}
		if(this.crit==1){
			this.damage*=2.5
		}
		if(this.classification.drone||this.type==499||this.type==542){
			this.check=[]
		}
    }
    display(layer,offsetX=0,offsetY=0){
        layer.push()
        layer.translate(this.position.x+offsetX,this.position.y+offsetY)
        layer.rotate(this.direction)
		layer.noStroke()
        switch(this.type){
			case 1: case 428:
				if(this.fade==1&&!(layer.index<game.disable.length&&game.disable[layer.index]==2)){
					//layer.image(graphics.minor[this.crit?1:0],0,0,10,20)
					layer.image(graphics.minor[this.crit?1:0],0,2.5,10,15)
					/*layer.fill(0)
					layer.ellipse(0,0,5)*/
				}else{
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.rect(0,4,1,8)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.rect(0,3,1,6)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.rect(0,2,1,4)
					layer.fill(250,this.fade)
					layer.ellipse(0,0,3)
				}
			break
			case 2:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 3:
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(0,0,480-this.fade*480)
					layer.fill(240-this.crit*200,80,160+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,120,200+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,240+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 4:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 5: case 68: case 135: case 136: case 240:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
			break
			case 6: case 15:
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 7:
				if(!this.active&&this.fade<1){
					layer.fill(200-this.crit*200,200,200+this.crit*200,this.fade)
					layer.ellipse(0,0,30-this.fade*30)
				}
			break
			case 8:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
			break
			case 9:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
			break
			case 10:
				layer.fill(120,240,120+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(120,200,120+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(120,160,120+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 11:
				layer.fill(240-this.crit*200,240,120+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,200,120+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,160,120+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 12:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 13:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(100-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 14:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.rect(0,12,24,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.rect(0,12,18,1)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.rect(0,12,12,1)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 16:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(240-this.crit*200,240+this.crit*200,40+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 17:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[12][0]-this.position.x,this.past[12][1]-this.position.y,8)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
			break
			case 18:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.rect(0,0,6,2)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 19:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,3,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 20:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				layer.fill(100,250,100,this.fade)
				layer.ellipse(0,0,2)
			break
			case 21:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,40,40,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,120,this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,40,this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 22:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,240,40,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,480-this.fade*480)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,320-this.fade*320)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
				}
			break
			case 23:
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,180,180+this.crit*200,this.fade)
					layer.ellipse(0,0,30-this.fade*30)
				}
			break
			case 24:
				layer.fill(240-this.crit*200,60,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,40,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,20,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 25: case 566:
				if(!this.active&&this.fade<1){
					layer.fill(200-this.crit*200,200,200+this.crit*200,this.fade)
					layer.ellipse(0,0,36-this.fade*36,27-this.fade*27)
				}
			break
			case 26:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,7)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,3)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,8,20)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 27:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(240-this.crit*200,240+this.crit*200,40+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,240,40,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 28:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,16,4,4,0)
			break
			case 29:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				layer.rotate(this.time*2)
				layer.quad(0,-1,-5,0,0,1,5,0)
				layer.quad(0,-5,-1,0,0,5,1,0)
			break
			case 30: case 311: case 312: case 450:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,90-this.fade*90)
				}
			break
			case 31:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.rect(0,0,8,8)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 32:
				layer.stroke(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.noFill()
				layer.ellipse(0,0,6,20)
				if(!this.active&&this.fade<1){
					layer.noStroke()
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 33:
				layer.fill(240-this.crit*200,120+this.crit*120,120+this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,160+this.crit*80,160+this.crit*120,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 34: case 367:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 35:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,250,200,this.fade)
				layer.ellipse(0,0,8)
			break
			case 36:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 37:
				if(!this.active&&this.fade<1){
					layer.fill(100-this.crit*200,250,100+this.crit*200,this.fade)
					layer.ellipse(0,0,30-this.fade*30)
				}
			break
			case 38:
				layer.fill(240-this.crit*200,120+this.crit*200,240+this.crit*40,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,120+this.crit*200,240+this.crit*40,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,120+this.crit*200,240+this.crit*40,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,250,this.fade)
				layer.quad(-4,0,0,-1,1,0,0,4)
				layer.fill(200,250,200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 39:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,200,200,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 40:
				if(!this.active&&this.fade<1){
					layer.fill(100-this.crit*200,250,100+this.crit*200,this.fade)
					layer.ellipse(0,0,40-this.fade*40)
					layer.fill(200-this.crit*200,200,200+this.crit*200,this.fade)
					layer.ellipse(0,0,30-this.fade*30)
				}
			break
			case 41:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.triangle(-3,0,3,0,0,-15)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 42:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,9)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 43:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,250,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 44:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,125,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 45:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240-this.crit*200,this.crit*240,this.crit*240,this.fade)
				layer.ellipse(0,0,4,20)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 46:
				if(!this.active&&this.fade<1){
					layer.fill(200-this.crit*200,200,200+this.crit*200,this.fade)
					layer.ellipse(0,0,30-this.fade*30)
					layer.rect(0,0,10-this.fade*10,40-this.fade*40)
					layer.rect(0,0,40-this.fade*40,10-this.fade*10)
				}
			break
			case 47:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(250,125,0,this.fade)
				layer.rect(0,0,8,8)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 48:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(40,this.fade)
				layer.rect(0,0,4,4)
			break
			case 49:
				layer.fill(240-this.crit*200,60,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,40,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,20,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.rect(0,0,3)
			break
			case 50:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
				layer.fill(100,250,100,this.fade)
				layer.ellipse(0,0,2,3)
			break
			case 51:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.time*4)
				layer.fill(150,0,0,this.fade)
				layer.quad(-2,0,0,-10,2,0,0,10)
				layer.quad(-10,0,0,-2,10,0,0,2)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
			break
			case 52:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
			break
			case 53:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,7)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,3)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,40,40,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,120,this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,40,this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 54:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,7)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,3)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240-this.crit*200,this.crit*240,this.crit*240,this.fade)
				layer.ellipse(0,0,4,20)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 55:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(240-this.crit*200,240+this.crit*200,40+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240-this.crit*200,240+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,3,10)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 56:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.rect(0,0,10,12)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.rect(0,0,8,8)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 57:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.rect(0,16,12,1)
				layer.rect(0,8,12,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.rect(0,16,9,1)
				layer.rect(0,8,9,1)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.rect(0,16,6,1)
				layer.rect(0,8,6,1)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 58:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,7)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,3)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,240,40,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,480-this.fade*480)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,320-this.fade*320)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
				}
			break
			case 59:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,250,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,125,0,this.fade)
				layer.ellipse(0,0,3,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 60:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				layer.fill(240-this.crit*200,this.crit*240,this.crit*240,this.fade)
				layer.ellipse(0,0,4,10)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 61:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.time*4)
				layer.fill(150,0,150,this.fade)
				layer.quad(-2,0,0,-10,2,0,0,10)
				layer.quad(-10,0,0,-2,10,0,0,2)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
			break
			case 62:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,0.75)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,2.25)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 63:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,240,80+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,240,120+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,250,this.fade)
				layer.quad(-4,0,0,-1,1,0,0,4)
				layer.fill(200,250,200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 64:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(250,0,250,this.fade)
				layer.rect(0,0,8,8)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 65:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,250-this.crit*50,this.crit*200,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 66:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,this.fade)
				layer.quad(-2.5,0,0,-1,2.5,0,0,1)
				layer.quad(-1,0,0,-2.5,1,0,0,2.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 67:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(250,0,250,this.fade)
				layer.rect(0,0,2)
			break
			case 69:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				regStar(layer,0,0,8,1,1,6,6,this.time*2)
			break
			case 70:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,6)
				layer.rect(0,0,1,10)
			break
			case 71:
				layer.fill(240-this.crit*200,140,20+this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,200,20+this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 72:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(250-this.crit*200,250,100+this.crit*150,this.fade)
				layer.ellipse(0,0,2)
			break
			case 73:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				layer.fill(240,0,240,this.fade)
				layer.ellipse(0,0,4,10)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,80+this.crit*160,200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,80+this.crit*160,140,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80+this.crit*160,80,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 74:
				layer.fill(200-this.crit*200,200,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,160,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 75:
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				regStar(layer,0,0,5,80*(1-this.time/this.base.time),80*(1-this.time/this.base.time),60*(1-this.time/this.base.time),60*(1-this.time/this.base.time),this.position.x+this.position.y)
				layer.fill(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				regStar(layer,0,0,5,40*(1-this.time/this.base.time),40*(1-this.time/this.base.time),30*(1-this.time/this.base.time),30*(1-this.time/this.base.time),this.position.x+this.position.y)
			break
			case 76:
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*240,240,160+this.crit*200,this.fade)
					layer.ellipse(0,0,30-this.fade*30)
				}
			break
			case 77:
				if(!this.active&&this.fade<1){
					layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
					layer.ellipse(0,0,40-this.fade*40,30-this.fade*30)
					layer.fill(200-this.crit*200,200,200+this.crit*200,this.fade)
					layer.ellipse(0,0,30-this.fade*30)
				}
			break
			case 78:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(250,125,0,this.fade)
				layer.ellipse(0,0,6)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 79:
				layer.strokeWeight(1)
				layer.noFill()
				layer.stroke(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.stroke(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 80:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(40,0,80,this.fade)
				layer.rect(0,0,6,2)
				layer.rect(0,-3,6,2)
				layer.rect(0,3,6,2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 81:
				layer.fill(200-this.crit*200,200,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,160,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 82:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(175,255,255,this.fade)
				layer.quad(-2,0,0,-2,2,0,0,2)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
			break
			case 83:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250-this.crit*250,250,250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(240,240,40,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 84: case 100:
				layer.noFill()
				layer.strokeWeight(1)
				layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,2,8)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,2,6)
				layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,2,4)
				layer.stroke(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 85:
				layer.scale(0.6)
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade)
				layer.ellipse(0,0,20)
				regStar(layer,0,0,7,24,24,15,15,this.position.x+this.position.y)
				regStar(layer,0,0,7,15,15,30,30,this.position.x+this.position.y)
				layer.fill(240-this.crit*200,180,this.crit*200,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,7,16,16,10,10,this.position.x+this.position.y)
				regStar(layer,0,0,7,10,10,20,20,this.position.x+this.position.y)
			break
			case 86:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,50-this.fade*50)
				}
			break
			case 87:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,6,3)
				layer.ellipse(0,0,3,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 88:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
				layer.fill(255,255,100,this.fade)
				regStar(layer,0,0,6,2,2,8,8,0)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,50-this.fade*50)
				}
			break
			case 89:
				layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*60,
						lcos(this.shocks[a][0])*60,
						lsin(this.shocks[a][1])*60,
						lcos(this.shocks[a][1])*60
					)
				}
			break
			case 90:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 91: case 237: case 238: case 239:
				layer.rotate(this.spin)
				layer.stroke(75,225,175,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(75,225,175,this.fade*0.5)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.stroke(40,120,60,this.fade)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
			break
			case 92:
				layer.rotate(this.spin)
				layer.stroke(75,225,175,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(75,225,175,this.fade*0.5)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.line(-9,0,9,0)
				layer.line(0,-9,0,9)
				layer.stroke(40,120,60,this.fade)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
			break
			case 93:
				layer.rotate(this.spin)
				layer.stroke(75,225,175,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(75,225,175,this.fade*0.5)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.line(0,-9,0,-11)
				layer.line(-9,0,-11,0)
				layer.line(9,0,11,0)
				layer.stroke(40,120,60,this.fade)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
			break
			case 94:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,125,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 95:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,6)
				layer.triangle(0,0,-1,-5,1,-5)
				layer.triangle(0,0,-1,5,1,5)
			break
			case 96:
				layer.rotate(this.spin)
				layer.stroke(75,225,175,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(75,225,175,this.fade*0.5)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.stroke(40,120,60,this.fade)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
				layer.arc(4,-9,8,6,-180,-90)
				layer.arc(-4,-9,8,6,-90,0)
			break
			case 97:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,4)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,8)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,24)
			break
			case 98:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250-this.crit*250,250,250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(240,140,40,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 99:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.noFill()
				layer.strokeWeight(1)
				layer.stroke(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 101:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,8,27)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 102:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,8)
			break
			case 103:
				layer.stroke(255-this.crit*150,100+this.crit*150,100+this.crit*150,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,100+this.crit*150,100+this.crit*150,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*48,
						lcos(this.shocks[a][0])*48,
						lsin(this.shocks[a][1])*24,
						lcos(this.shocks[a][1])*24
					)
				}
			break
			case 104:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(175,this.fade)
				regStar(layer,0,0,9,8,8,4,4,0)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 105:
				layer.fill(240-this.crit*200,60,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,40,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,20,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,-1,2)
			break
			case 106: case 169: case 170:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
			break
			case 107:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,9)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 108:
				layer.rotate(this.spin)
				layer.stroke(75,225,175,this.fade)
				layer.strokeWeight(2.25)
				layer.noFill()
				layer.ellipse(0,-1.875,9,9)
				layer.stroke(75,225,175,this.fade*0.5)
				layer.strokeWeight(3)
				layer.ellipse(0,-1.875,9,9)
				layer.strokeWeight(2.25)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,13.5,13.5,-60,240)
				layer.line(-7.75,1.5,-7.75,-1.5)
				layer.line(7.75,1.5,7.75,-1.5)
				layer.line(-1.5,7.75,1.5,7.75)
				layer.stroke(40,120,60,this.fade)
				layer.strokeWeight(1.5)
				layer.arc(0,0,13.5,13.5,240,300)
			break
			case 109:
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,45*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,22.5*(1-this.time/this.base.time))
			break
			case 110:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,90-this.fade*90)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,45-this.fade*45)
				}
			break
			case 111:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
			break
			case 112:
				layer.noFill()
				layer.strokeWeight(1)
				layer.stroke(240-this.crit*120,40+this.crit*200,40+this.crit*200,this.fade)
				layer.rect(0,4,2,8)
				layer.stroke(240-this.crit*160,80+this.crit*200,80+this.crit*200,this.fade)
				layer.rect(0,3,2,6)
				layer.stroke(240-this.crit*200,120+this.crit*200,120+this.crit*200,this.fade)
				layer.rect(0,2,2,4)
				layer.stroke(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 113:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade*min(1,this.timer/150))
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 114:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,10)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,250,250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
			break
			case 115:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,10)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*240,240,240,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(200-this.crit*200,200,200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(160-this.crit*160,160,160,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
			break
			case 116:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,7.5)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4.5)
				regStar(layer,0,0,3,1.5,1.5,6,6,this.direction+this.position.x)
			break
			case 117:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				regStar(layer,0,0,4,1,1,4,4,this.direction+this.position.x)
			break
			case 118:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
			break
			case 119: case 145:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2.4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3.6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,5,5,this.position.x+this.timer)
			break
			case 120:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				layer.rect(0,0,10,24)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
			break
			case 121:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,6,6,this.position.x+this.timer)
				layer.fill(100,this.fade)
				regTriangle(layer,0,0,3,3,this.position.x+this.timer+60)
			break
			case 122:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(252,130,8,this.fade)
				regTriangle(layer,0,0,6,6,this.position.x+this.timer)
			break
			case 123:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(231,137,109,this.fade)
				regTriangle(layer,0,0,6,6,this.position.x+this.timer)
			break
			case 124:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,8,8,this.position.x+this.timer)
			break
			case 125:
				if(this.crit==1){
					layer.fill(100,250,250,this.fade*0.5)
					layer.ellipse(0,0,28)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
			break
			case 126:
				if(this.crit==1){
					layer.fill(100,250,250,this.fade*0.5)
					layer.ellipse(0,0,28)
				}
				layer.fill(80,this.fade)
				layer.rect(0,-10,8,8)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
			break
			case 127:
				layer.noFill()
				if(this.crit==1){
					layer.stroke(100,250,250,this.fade*0.5)
					layer.strokeWeight(10)
					layer.ellipse(0,0,13)
				}
				layer.stroke(250,this.fade)
				layer.strokeWeight(6)
				layer.ellipse(0,0,13)
			break
			case 128:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(36,8,144,this.fade)
				regTriangle(layer,0,0,6,6,this.position.x+this.timer)
			break
			case 129:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(225,55,73,this.fade)
				regTriangle(layer,0,0,6,6,this.position.x+this.timer)
			break
			case 130:
				if(this.crit==1){
					layer.fill(100,250,250,this.fade*0.5)
					layer.ellipse(0,0,21)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,15)
			break
			case 131:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8+16*this.timer/this.base.time)
			break
			case 132:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2.4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3.6)
				layer.fill(250,this.fade)
				layer.rotate(this.position.x+this.timer)
				layer.rect(0,0,6)
			break
			case 133: case 539:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.triangle(-1,0,1,0,0,-4)
			break
			case 134: case 437:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.ellipse(0,-10,8)
				layer.ellipse(0,10,8)
				layer.ellipse(-10,0,8)
				layer.ellipse(10,0,8)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
			break
			case 137:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(50,25,50,this.fade)
				regTriangle(layer,0,0,8,8,this.position.x+this.timer)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,5,5,this.position.x+this.timer)
			break
			case 138:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.triangle(-6,-10,0,-10,-3,-18)
				layer.triangle(6,-10,0,-10,3,-18)
				layer.triangle(-6,10,0,10,-3,18)
				layer.triangle(6,10,0,10,3,18)
				layer.triangle(-10,-6,-10,0,-18,-3)
				layer.triangle(-10,6,-10,0,-18,3)
				layer.triangle(10,-6,10,0,18,-3)
				layer.triangle(10,6,10,0,18,3)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
			break
			case 139:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,-1,6,1)
				layer.rect(0,1,6,1)
			break
			case 140:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,0,5,1)
				layer.rect(0,0,1,5)
			break
			case 141:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,0,7,1)
				layer.rect(0,0,5,2)
			break
			case 142:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(-1.5,0,3,1)
				layer.rect(0,-1.5,1,3)
				layer.rotate(-45)
				layer.rect(0,-1.5,1,3)
			break
			case 143:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,7.5,7.5,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 144:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				layer.stroke(250,this.fade)
				layer.strokeWeight(2)
				layer.noFill()
				layer.ellipse(0,0,24)
			break
			case 146:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade*min(1,this.timer/150))
				layer.ellipse(0,-3,2)
				layer.ellipse(0,3,2)
				layer.ellipse(-3,0,2)
				layer.ellipse(3,0,2)
			break
			case 147:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 148:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,250,0,this.fade)
				layer.triangle(-1,0,1,0,0,-4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 149:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(255,125,0,this.fade)
				layer.triangle(-1,0,1,0,0,-4)
				layer.fill(255,50,0,this.fade)
				layer.triangle(-1,0,1,0,0,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 150:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4*this.speed/this.base.speed,1,8*this.speed/this.base.speed)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3*this.speed/this.base.speed,1,6*this.speed/this.base.speed)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2*this.speed/this.base.speed,1,4*this.speed/this.base.speed)
				layer.fill(200,175,250,this.fade)
				layer.triangle(-1,0,1,0,0,-4)
				layer.triangle(-1,0,1,0,0,4)
				layer.triangle(0,-1,0,1,-4,0)
				layer.triangle(0,-1,0,1,4,0)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 151:
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 152:
				layer.fill(160-this.crit*160,160+this.crit*40,160+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(220-this.crit*220,220+this.crit*40,220+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 153:
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 154:
				if(this.crit==1){
					layer.fill(100,250,250,this.fade*0.5)
					layer.ellipse(0,0,28)
				}
				layer.rotate(this.time*5)
				layer.fill(80,this.fade)
				layer.rect(0,-10,6,6)
				layer.rect(0,10,6,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
			break
			case 155:
				layer.rotate(-15)
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.rotate(30)
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
			break
			case 156:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(100-this.crit*100,this.crit*150,this.crit*150,this.fade*min(1,this.timer/150))
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,216-this.fade*216)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,144-this.fade*144)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,72-this.fade*72)
				}
			break
			case 157:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 158:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,12,12,this.position.x+this.timer)
				layer.beginShape()
				for(let a=0,la=3;a<la;a++){
					layer.vertex(lsin(this.position.x+this.timer+a*120+45)*10,lcos(this.position.x+this.timer+a*120+45)*10)
					layer.vertex(lsin(this.position.x+this.timer+a*120+75)*10,lcos(this.position.x+this.timer+a*120+75)*10)
				}
				layer.endShape()
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(-1.5,0,3,1)
				layer.rect(0,-1.5,1,3)
				layer.rotate(-45)
				layer.rect(0,-1.5,1,3)
			break
			case 159:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,12,12,this.position.x+this.timer)
				layer.beginShape()
				for(let a=0,la=3;a<la;a++){
					layer.vertex(lsin(this.position.x+this.timer+a*120+45)*10,lcos(this.position.x+this.timer+a*120+45)*10)
					layer.vertex(lsin(this.position.x+this.timer+a*120+75)*10,lcos(this.position.x+this.timer+a*120+75)*10)
				}
				layer.endShape()
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,0,7,1)
				layer.rect(0,0,5,2)
			break
			case 160:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,12,12,this.position.x+this.timer	)
				layer.beginShape()
				for(let a=0,la=3;a<la;a++){
					layer.vertex(lsin(this.position.x+this.timer+a*120+45)*10,lcos(this.position.x+this.timer+a*120+45)*10)
					layer.vertex(lsin(this.position.x+this.timer+a*120+75)*10,lcos(this.position.x+this.timer+a*120+75)*10)
				}
				layer.endShape()
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,-1,6,1)
				layer.rect(0,1,6,1)
			break
			case 161:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,12,12,this.position.x+this.timer)
				layer.beginShape()
				for(let a=0,la=3;a<la;a++){
					layer.vertex(lsin(this.position.x+this.timer+a*120+45)*10,lcos(this.position.x+this.timer+a*120+45)*10)
					layer.vertex(lsin(this.position.x+this.timer+a*120+75)*10,lcos(this.position.x+this.timer+a*120+75)*10)
				}
				layer.endShape()
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,0,5,1)
				layer.rect(0,0,1,5)
			break
			case 162:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.quad(-6,-10,-8,-14,8,-14,6,-10)
				layer.quad(-6,10,-8,14,8,14,6,10)
				layer.quad(-10,-6,-14,-8,-14,8,-10,6)
				layer.quad(10,-6,14,-8,14,8,10,6)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
			break
			case 163:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.ellipse(0,-10,8)
				layer.ellipse(0,10,8)
				layer.ellipse(-10,0,8)
				layer.ellipse(10,0,8)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
				layer.fill(25,225,250,this.fade)
				layer.rect(0,0,8)
			break
			case 164:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.quad(-4.5,-10,-6,-13,6,-13,4.5,-10)
					layer.rotate(60)
					layer.ellipse(0,-11,6)
					layer.rotate(60)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,22)
			break
			case 165:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.ellipse(0,-10,8)
				layer.ellipse(0,10,8)
				layer.ellipse(-10,0,8)
				layer.ellipse(10,0,8)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
				layer.fill(125,this.fade)
				layer.ellipse(0,0,8)
			break
			case 166:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.triangle(-3,-1,-3,1,-6,0)
				layer.triangle(3,-1,3,1,6,0)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,90-this.fade*90)
				}
			break
			case 167:
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.rect(0,0,4,30)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.rect(0,0,3,30)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.rect(0,0,2,30)
				layer.fill(200,250,250,this.fade)
				layer.rect(0,0,1,30)
			break
			case 168:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,0.9)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,1.8)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,2.7)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,3.75,3.75,this.position.x+this.timer)
			break
			case 171:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(139,254,106,this.fade)
				regTriangle(layer,0,0,6,6,this.position.x+this.timer)
			break
			case 172:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2.4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3.6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,5,5,this.position.x+this.timer)
				layer.fill(50,150,200,this.fade)
				regTriangle(layer,0,0,3,3,this.position.x+this.timer)
			break
			case 173:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rect(0,-6,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 174:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,9)
				layer.fill(80,this.fade)
				layer.ellipse(0,0,3)
			break
			case 175:
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 176:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,16,2,2,0)
			break
			case 177:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-6,6,12)
					layer.rotate(60)
					layer.quad(-2,-6,2,-6,6,-11,-6,-11)
					layer.rotate(60)
				}
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
			break
			case 178:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-6,6,12)
					layer.rect(0,-7,3,14)
					layer.rotate(120)
				}
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
			break
			case 179:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-6,6,12)
					layer.rotate(60)
					layer.triangle(-3,-5,3,-5,0,-15)
					layer.rotate(60)
				}
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
			break
			case 180:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				layer.rect(0,0,4,16)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,20/3,20/3,22.5)
			break
			case 181:
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,14)
				}
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
			break
			case 182:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-6,6,12)
					layer.rotate(120)
				}
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
			break
			case 183:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-4.5,4.5,9)
					layer.rotate(120)
				}
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,7.5,7.5,22.5)
			break
			case 184:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(atan2(this.velocity.x,-this.velocity.y))
				layer.fill(100,this.fade)
				layer.rect(-2,-8,3,8)
				layer.rect(2,-8,3,8)
				layer.quad(-4,-5,4,-5,6,-9,-6,-9)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,0)
			break
			case 185:
				layer.rotate(this.position.x)
				layer.fill(100,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-10,8,6)
					layer.quad(-4,-13,4,-13,6,-16,-6,-16)
					layer.rotate(120)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,6)
			break
			case 186:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,250,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 187:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(40,240,240,this.fade)
				layer.ellipse(0,0,3,9)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,120,this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,40,this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 188:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(100-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 189:
				layer.fill(160-this.crit*160,240,240,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(80-this.crit*80,160,160,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 190:
				layer.stroke(240-this.crit*240,240,240,this.fade)
				layer.strokeWeight(4)
				layer.line(0,0,0,-this.extent)
				layer.stroke(200-this.crit*200,200,200,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(160-this.crit*160,160,160,this.fade)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
				layer.stroke(200,250,250,this.fade)
				layer.strokeWeight(1)
				layer.line(0,0,0,-this.extent)
			break
			case 191:
				layer.stroke(240-this.crit*240,80+this.crit*160,80+this.crit*160,this.fade)
				layer.strokeWeight(4)
				layer.line(0,0,0,-this.extent)
				layer.stroke(200-this.crit*200,40+this.crit*180,40+this.crit*180,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(160-this.crit*160,this.crit*200,this.crit*200,this.fade)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
				layer.stroke(120-this.crit*120,this.crit*220,this.crit*220,this.fade)
				layer.strokeWeight(1)
				layer.line(0,0,0,-this.extent)
			break
			case 192:
				if(this.crit==1){
					layer.fill(100,250,250,this.fade*0.5)
					layer.ellipse(0,0,28)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
				layer.fill(200,this.fade)
				layer.ellipse(0,0,12)
			break
			case 193:
				layer.stroke(200-this.crit*150,255,255,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(200-this.crit*150,255,255,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*60,
						lcos(this.shocks[a][0])*60,
						lsin(this.shocks[a][0])*(this.shocks[a][1]*0.1+4),
						lcos(this.shocks[a][0])*(this.shocks[a][1]*0.1+4)
					)
				}
			break
			case 194:
				layer.stroke(255-this.crit*150,255,200+this.crit*50,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,255,200+this.crit*50,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*60,
						lcos(this.shocks[a][0])*60,
						0,0
					)
					layer.line(
						lsin(this.shocks[a][1])*60,
						lcos(this.shocks[a][1])*60,
						0,0
					)
				}
			break
			case 195:
				layer.stroke(100-this.crit*50,200+this.crit*50,100+this.crit*150,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				layer.strokeJoin(ROUND)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(100-this.crit*50,200+this.crit*50,100+this.crit*150,this.fade*this.shocks[a][2])
					if(
						abs(this.shocks[a][0]-this.shocks[a][1])<180
					){
						layer.triangle(
							lsin(this.shocks[a][0])*60,
							lcos(this.shocks[a][0])*60,
							lsin(this.shocks[a][1])*60,
							lcos(this.shocks[a][1])*60,
							lsin(this.shocks[a][0]*0.5+this.shocks[a][1]*0.5)*60,
							lcos(this.shocks[a][0]*0.5+this.shocks[a][1]*0.5)*60
						)
					}else if(
						abs(this.shocks[a][0]-this.shocks[a][1]+360)<180
					){
						layer.triangle(
							lsin(this.shocks[a][0])*60,
							lcos(this.shocks[a][0])*60,
							lsin(this.shocks[a][1]-360)*60,
							lcos(this.shocks[a][1]-360)*60,
							lsin(this.shocks[a][0]*0.5+this.shocks[a][1]*0.5-180)*60,
							lcos(this.shocks[a][0]*0.5+this.shocks[a][1]*0.5-180)*60
						)
					}else if(
						abs(this.shocks[a][0]-this.shocks[a][1]-360)<180
					){
						layer.triangle(
							lsin(this.shocks[a][0])*60,
							lcos(this.shocks[a][0])*60,
							lsin(this.shocks[a][1]-360)*60,
							lcos(this.shocks[a][1]+360)*60,
							lsin(this.shocks[a][0]*0.5+this.shocks[a][1]*0.5+180)*60,
							lcos(this.shocks[a][0]*0.5+this.shocks[a][1]*0.5+180)*60
						)
					}
				}
				layer.strokeJoin(MITER)
			break
			case 196:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rect(0,-6,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
			break
			case 197:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rect(-2,-4,2,3)
				layer.rect(2,-4,2,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 198:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,2.25,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,3,4)
				layer.fill(80,this.fade)
				layer.rect(0,-3,2.25,2.25)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,9)
			break
			case 199:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rect(0,-4,4,3)
				layer.fill(80,this.fade)
				layer.rect(0,-5,2,5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 200:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,6,6,this.position.x+this.timer)
				layer.fill(100,this.fade)
				regTriangle(layer,0,0,3,3,this.position.x+this.timer+60)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,2)
			break
			case 201:
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,14)
				}
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(250,250,50,this.fade)
				layer.ellipse(0,0,4)
			break
			case 202:
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,125,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 203:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
				layer.quad(-3,-3,0.5,-0.5,3,3,-0.5,0.5)
				layer.quad(-3,3,0.5,0.5,3,-3,-0.5,-0.5)
			break
			case 204:
				layer.rotate(this.spin)
				layer.stroke(255,this.fade*this.visible)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(255,this.fade*0.5*this.visible)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(129-this.crit*100,124+this.crit*125,129+this.crit*125,this.fade*this.visible)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.stroke(89,84,89,this.fade*this.visible)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
			break
			case 205:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,80,160+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,120,200+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				regStar(layer,0,0,3,2,2,9,9,this.direction+this.position.x)
				layer.fill(250-this.crit*250,125+this.crit*125,150+this.crit*100,this.fade)
				layer.ellipse(0,0,4)
			break
			case 206:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,80,160+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,120,200+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,6,6,this.direction+this.position.x)
				layer.fill(250-this.crit*250,125+this.crit*125,150+this.crit*100,this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(0,0,288-this.fade*288)
					layer.fill(240-this.crit*200,100,180+this.crit*200,this.fade)
					layer.ellipse(0,0,192-this.fade*192)
					layer.fill(240-this.crit*200,160,240+this.crit*200,this.fade)
					layer.ellipse(0,0,96-this.fade*96)
				}
			break
			case 207:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.quad(-3,-3,0.5,-0.5,3,3,-0.5,0.5)
				layer.quad(-3,3,0.5,0.5,3,-3,-0.5,-0.5)
			break
			case 208:
				layer.rotate(this.spin)
				layer.stroke(150,150,225,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(150,150,225,this.fade*0.5)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.stroke(150,150,150,this.fade)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
			break
			case 209:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,6)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,0.8)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2.4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3.6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3.6)
				regStar(layer,0,0,3,1.2,1.2,4.8,4.8,this.direction+this.position.x)
			break
			case 210:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				layer.rect(0,0,5,22.5)
				layer.rect(0,0,22.5,5)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
			break
			case 211:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2.4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3.6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,5,5,this.position.x+this.timer)
				layer.fill(250-this.crit*200,50+this.crit*200,50+this.crit*200,this.fade)
				regTriangle(layer,0,0,3,3,this.position.x+this.timer+60)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,192-this.fade*192)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,128-this.fade*128)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,64-this.fade*64)
				}
			break
			case 212:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				layer.fill(250,100,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 213:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(100,this.fade)
				layer.ellipse(0,0,5)
				layer.rect(0,-3,3,2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 214:
				layer.stroke(240-this.crit*240,40+this.crit*200,240,this.fade)
				layer.strokeWeight(4*this.time*0.8)
				layer.line(0,0,0,-this.extent)
				layer.stroke(200-this.crit*200,20+this.crit*220,200+this.crit*40,this.fade)
				layer.strokeWeight(3*this.time*0.8)
				layer.line(0,0,0,-this.extent)
				layer.stroke(160-this.crit*160,this.crit*240,160+this.crit*80,this.fade)
				layer.strokeWeight(2*this.time*0.8)
				layer.line(0,0,0,-this.extent)
				layer.stroke(120-this.crit*120,this.crit*240,120+this.crit*120,this.fade)
				layer.strokeWeight(1*this.time*0.8)
				layer.line(0,0,0,-this.extent)
			break
			case 215:
				layer.scale(0.6)
				layer.fill(80,120,60,this.fade)
				layer.ellipse(0,0,20)
				regStar(layer,0,0,7,24,24,15,15,this.position.x+this.position.y)
				regStar(layer,0,0,7,15,15,30,30,this.position.x+this.position.y)
				layer.fill(80,120,60,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,7,16,16,10,10,this.position.x+this.position.y)
				regStar(layer,0,0,7,10,10,20,20,this.position.x+this.position.y)
			break
			case 216:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,10)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,250,250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(100,250,100+this.crit*150,this.fade)
				layer.rect(0,0,1,5)
				layer.rect(0,0,5,1)
			break
			case 217:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,5,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
			break
			case 218: case 429:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,2,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,2,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,2,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 219:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.75,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.75,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.75,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,2.25)
			break
			case 220:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,7.5)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*240,240,240,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
					layer.fill(200-this.crit*200,200,200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
					layer.fill(160-this.crit*160,160,160,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				}
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,4.5)
				regStar(layer,0,0,3,1.5,1.5,6,6,this.direction+this.position.x)
			break
			case 221:
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,14)
				}
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(50,250,50,this.fade)
				layer.ellipse(0,0,4)
			break
			case 222: case 424: case 479:
				layer.fill(200-this.crit*200,240,200+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,200,160+this.crit*80,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 223:
				layer.fill(200-this.crit*200,240,200+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,200,160+this.crit*80,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
				layer.fill(80+this.crit*160,240,240,this.fade*this.time/this.base.time)
				regStar(layer,0,0,6,20*(1-this.time/this.base.time),20*(1-this.time/this.base.time),10*(1-this.time/this.base.time),10*(1-this.time/this.base.time),this.spin)
			break
			case 224:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				layer.rect(0,-1,6,1)
				layer.rect(0,1,6,1)
			break
			case 225:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(125,125,175,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 226:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(200,this.fade)
				layer.ellipse(0,0,6)
			break
			case 227:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-6,6,12)
					layer.rotate(120)
				}
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
				layer.rotate(60)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-3,3,6)
					layer.rotate(120)
				}
				layer.ellipse(0,0,10)
			break
			case 228:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,4)
				layer.quad(0,-1,-3,0,0,1,3,0)
				layer.quad(0,-3,-1,0,0,3,1,0)
				if(this.explosion>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.explosion)
					layer.ellipse(0,0,270*(1-this.explosion))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.explosion)
					layer.ellipse(0,0,180*(1-this.explosion))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.explosion)
					layer.ellipse(0,0,90*(1-this.explosion))
				}
			break
			case 229:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4,12)
				layer.fill(240-this.crit*120,120+this.crit*120,120+this.crit*120,this.fade)
				layer.ellipse(0,-6,2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,50-this.fade*50)
				}
			break
			case 230:
				layer.fill(120-this.crit*120,240,80+this.crit*160,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(160-this.crit*160,240,140+this.crit*100,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(200-this.crit*200,240,200+this.crit*40,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,250,200,this.fade)
				layer.ellipse(0,0,3)
				layer.triangle(-1,0,1,0,0,-4)
			break
			case 231:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,125,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.ellipse(0,0,3,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 232:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6,3)
				layer.ellipse(0,0,3,6)
				layer.fill(100,250,100,this.fade)
				layer.ellipse(0,0,3)
			break
			case 233:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(200,210,250,this.fade)
				layer.rect(0,0,20)
				layer.fill(175,this.fade)
				layer.ellipse(0,-10,8)
				layer.ellipse(0,10,8)
				layer.ellipse(-10,0,8)
				layer.ellipse(10,0,8)
			break
			case 234:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.ellipse(0,-6,4)
				layer.ellipse(0,6,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 235:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x)
				layer.fill(250,this.fade)
				layer.rect(0,0,6,9,1.5)
				layer.fill(125-this.crit*125,125+this.crit*100,125+this.crit*100,this.fade)
				layer.rect(0,0,random(2,4),random(2,4))
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,405-this.fade*405)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
				}
			break
			case 236:
				layer.stroke(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
				layer.strokeWeight(4)
	            layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade*0.1)
				layer.ellipse(0,0,40)
				layer.noStroke()
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
			break
			case 241:
				layer.fill(240-this.crit*120,40+this.crit*200,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*160,80+this.crit*200,80+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,120+this.crit*200,120+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 242:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,3,0.75,6)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,2.25,0.75,4.5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,1.5,0.75,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,2.25)
				layer.triangle(-0.75,0,0.75,0,0,-3)
			break
			case 243:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,20)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,4)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,8)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,12)
				}
				layer.fill(250,250,250,this.fade)
				layer.ellipse(0,0,12)
				regStar(layer,0,0,3,4,4,16,16,this.direction+this.position.x)
			break
			case 244:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,2)
			break
			case 245:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				regStar(layer,0,0,5,1,1,4,4,this.direction+this.position.x)
			break
			case 246:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(250-this.crit*150,this.crit*250,this.crit*250,this.fade)
				regStar(layer,0,0,5,1,1,4,4,this.direction+this.position.x)
			break
			case 247:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(250-this.crit*200,100+this.crit*150,250,this.fade)
				regStar(layer,0,0,5,1,1,4,4,this.direction+this.position.x)
			break
			case 248:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(50,250,50+this.crit*200,this.fade)
				layer.ellipse(0,0,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.fill(50,250,50+this.crit*200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 249:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 250:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,80,160+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,120,200+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,1.5,1.5,6.75,6.75,this.direction+this.position.x)
				layer.fill(250-this.crit*250,125+this.crit*125,150+this.crit*100,this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(0,0,216-this.fade*216)
					layer.fill(240-this.crit*200,100,180+this.crit*200,this.fade)
					layer.ellipse(0,0,144-this.fade*144)
					layer.fill(240-this.crit*200,160,240+this.crit*200,this.fade)
					layer.ellipse(0,0,72-this.fade*72)
				}
			break
			case 251:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,8,0.8,16)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,6,0.8,12)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,0.8,8)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,2,4)
			break
			case 252:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.quad(-8,-10,8,-10,9,-12,-9,-12)
				layer.quad(-8,10,8,10,9,12,-9,12)
				layer.quad(-10,-8,-10,8,-12,9,-12,-9)
				layer.quad(10,-8,10,8,12,9,12,-9)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
				layer.fill(125,this.fade)
				layer.ellipse(0,0,12)
			break
			case 253:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rotate(-30)
				layer.rect(0,-6,6,3)
				layer.rotate(60)
				layer.rect(0,-6,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 254:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,7.5)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,2.5)
			break
			case 255:
				layer.stroke(240-this.crit*240,80+this.crit*160,80+this.crit*160,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(200-this.crit*200,40+this.crit*180,40+this.crit*180,this.fade)
				layer.strokeWeight(2.25)
				layer.line(0,0,0,-this.extent)
				layer.stroke(160-this.crit*160,this.crit*200,this.crit*200,this.fade)
				layer.strokeWeight(1.5)
				layer.line(0,0,0,-this.extent)
				layer.stroke(120-this.crit*120,this.crit*220,this.crit*220,this.fade)
				layer.strokeWeight(0.75)
				layer.line(0,0,0,-this.extent)
			break
			case 256:
				layer.stroke(240-this.crit*240,160+this.crit*80,this.crit*240,this.fade)
				layer.strokeWeight(4)
				layer.line(0,0,0,-this.extent)
				layer.stroke(240-this.crit*240,120+this.crit*100,this.crit*240,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(240-this.crit*240,80+this.crit*120,this.crit*240,this.fade)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
				layer.stroke(240-this.crit*240,60+this.crit*140,this.crit*240,this.fade)
				layer.strokeWeight(1)
				layer.line(0,0,0,-this.extent)
			break
			case 257:
				layer.stroke(180-this.crit*90,240,180+this.crit*60,this.fade)
				layer.strokeWeight(4)
				layer.line(0,0,0,-this.extent)
				layer.stroke(120-this.crit*60,240,120+this.crit*120,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(60-this.crit*30,240,60+this.crit*160,this.fade)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
				layer.stroke(0,240,this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.line(0,0,0,-this.extent)
			break
			case 258: case 549:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(180-this.crit*180,180,240,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 259:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x+this.timer)
				layer.fill(125,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rotate(60)
					layer.rect(0,-7,12,4)
				}
				layer.rotate(-180)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,14,14,0)
				layer.rotate(this.timer*3-this.position.x)
				layer.fill(80,this.fade)
				layer.ellipse(0,0,6)
				for(let a=0,la=3;a<la;a++){
					layer.rotate(60)
					layer.rect(0,0,18,2)
				}
				layer.rotate(-180)
				layer.fill(225,125,25,this.fade)
				layer.ellipse(0,0,4)
			break
			case 260:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.ellipse(0,0,4)
				layer.stroke(150,this.fade)
				layer.strokeWeight(2)
				layer.noFill()
				layer.ellipse(0,0,36)
				layer.noStroke()
				layer.fill(225,this.fade)
				layer.ellipse(18*lcos(this.time),-18*lsin(this.time),12)
				layer.ellipse(-18*lcos(this.time),18*lsin(this.time),12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(18*lcos(this.time),-18*lsin(this.time),4)
				layer.ellipse(-18*lcos(this.time),18*lsin(this.time),4)
			break
			case 261: case 373:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(125,this.fade)
				regTriangle(layer,0,0,11,11,this.position.x+this.timer)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
			break
			case 262:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.triangle(-1,0,1,0,0,-4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,50-this.fade*50)
				}
			break
			case 263:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,10)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(150,255,150,this.fade)
				regStar(layer,0,0,3,6,6,1.5,1.5,this.direction+this.position.x)
				layer.fill(250,250,250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
			break
			case 264:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,4)
				layer.rotate(-15)
				layer.rect(0,0,1,6)
				layer.rotate(30)
				layer.rect(0,0,1,6)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,405-this.fade*405)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
				}
			break
			case 265:
				layer.stroke(240-this.crit*240,240,80+this.crit*160,this.fade)
				layer.strokeWeight(4)
				layer.line(0,0,0,-this.extent)
				layer.stroke(200-this.crit*200,200,40+this.crit*180,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(160-this.crit*160,160,this.crit*200,this.fade)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
				layer.stroke(120-this.crit*120,120,this.crit*220,this.fade)
				layer.strokeWeight(1)
				layer.line(0,0,0,-this.extent)
			break
			case 266:
				layer.stroke(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
				layer.strokeWeight(4)
	            layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade*0.1)
				layer.ellipse(0,0,40)
				layer.noStroke()
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,80,80+this.crit*160,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,120,120+this.crit*120,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,160,160+this.crit*80,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 267:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.stroke(150,this.fade)
				layer.strokeWeight(2)
				layer.noFill()
				layer.ellipse(0,0,24)
				layer.noStroke()
				layer.fill(225,this.fade)
				layer.ellipse(13.5*lsin(this.time),13.5*lcos(this.time),9)
				layer.ellipse(-13.5*lsin(this.time),-13.5*lcos(this.time),9)
				layer.ellipse(13.5*lcos(this.time),-13.5*lsin(this.time),9)
				layer.ellipse(-13.5*lcos(this.time),13.5*lsin(this.time),9)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(13.5*lsin(this.time),13.5*lcos(this.time),3)
				layer.ellipse(-13.5*lsin(this.time),-13.5*lcos(this.time),3)
				layer.ellipse(13.5*lcos(this.time),-13.5*lsin(this.time),3)
				layer.ellipse(-13.5*lcos(this.time),13.5*lsin(this.time),3)
			break
			case 268:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(100,125,125,this.fade)
				layer.ellipse(0,-10,8)
				layer.ellipse(0,10,8)
				layer.ellipse(-10,0,8)
				layer.ellipse(10,0,8)
				layer.fill(200,250,250,this.fade)
				layer.rect(0,0,20)
			break
			case 269:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rect(0,-6,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(150,250,100,this.fade)
				layer.ellipse(0,0,6)
			break
			case 270:
				layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*60,
						lcos(this.shocks[a][0])*60,
						lsin(this.shocks[a][1])*60,
						lcos(this.shocks[a][1])*60
					)
				}
				layer.noStroke()
				layer.fill(225,this.fade)
				layer.ellipse(60*lsin(this.time),60*lcos(this.time),12)
				layer.ellipse(-60*lsin(this.time),-60*lcos(this.time),12)
				layer.ellipse(60*lcos(this.time),-60*lsin(this.time),12)
				layer.ellipse(-60*lcos(this.time),60*lsin(this.time),12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(60*lsin(this.time),60*lcos(this.time),4)
				layer.ellipse(-60*lsin(this.time),-60*lcos(this.time),4)
				layer.ellipse(60*lcos(this.time),-60*lsin(this.time),4)
				layer.ellipse(-60*lcos(this.time),60*lsin(this.time),4)
			break
			case 271:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*this.visible)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*this.visible)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*this.visible)
				layer.ellipse(this.past[8][0]-this.position.xs,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade*this.visible)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-6,6,12)
					layer.rotate(120)
				}
				layer.fill(250,this.fade*this.visible)
				regPoly(layer,0,0,8,10,10,22.5)
				layer.fill(125,this.fade*this.visible)
				regTriangle(layer,0,0,6,6,this.timer)
			break
			case 272:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.rotate(this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				for(let a=0,la=3;a<la;a++){
					layer.triangle(-1,0,1,0,0,-8)
					layer.rotate(120)
				}
			break
			case 273:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,0,1,5)
				layer.rect(0,0,5,1)
			break
			case 274:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,3,2,6)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,2,3,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,1,4,2)
				layer.fill(80,this.fade)
				layer.rect(0,-2,3,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
			break
			case 275:
				layer.rotate(this.spin)
				layer.stroke(75,175,225,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(75,175,225,this.fade*0.5)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.stroke(40,120,60,this.fade)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
			break
			case 276:
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,20*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,10*(1-this.time/this.base.time))
			break
			case 277:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.rect(0,0,7,7)
			break
			case 278:
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,8)
			break
			case 279:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,240,80,this.fade)
				layer.quad(-2.5,0,0,-1,2.5,0,0,1)
				layer.quad(-1,0,0,-2.5,1,0,0,2.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 280:
				layer.fill(240-this.crit*200,240,40+this.crit*200,(6*this.fade-5))
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,(6*this.fade-5))
				layer.rect(0,4.5,1,9)
				layer.fill(240-this.crit*200,80,40+this.crit*200,(6*this.fade-5))
				layer.rect(0,3,1,6)
				layer.fill(120,120+this.crit*200,120+this.crit*200,(6*this.fade-5))
				layer.ellipse(0,0,9,30)
				layer.fill(100,100+this.crit*200,100+this.crit*200,(6*this.fade-5))
				layer.ellipse(0,0,6,25)
				layer.fill(25,225,250,(6*this.fade-5))
				layer.ellipse(0,0,5)
				if(!this.active&&this.fade<1&&6*this.fade-5>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,600-(6*this.fade-5)*600)
					layer.fill(240-this.crit*200,160,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,400-(6*this.fade-5)*400)
					layer.fill(240-this.crit*200,80,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,200-(6*this.fade-5)*200)
				}
			break
			case 281:
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,100,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 282:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				layer.triangle(-1,-1,1,-1,0,-4)
				layer.triangle(-1,1,1,1,0,4)
			break
			case 283:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.ellipse(0,-10,8)
				layer.ellipse(0,10,8)
				layer.ellipse(-10,0,8)
				layer.ellipse(10,0,8)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
				layer.stroke(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
				layer.strokeWeight(4)
	            layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade*0.1)
				layer.ellipse(0,0,120)
			break
			case 284:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(233-this.crit*180,181+this.crit*60,121+this.crit*120,this.fade*min(1,this.timer/90))
				layer.ellipse(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 285:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.fill(50,225,50,this.fade)
				layer.arc(0,0,2,2,-90,90)
				layer.fill(175,25,175,this.fade)
				layer.arc(0,0,2,2,90,270)
			break
			case 286:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(101-this.crit*100,240,236,this.fade*min(1,this.timer/90))
				layer.ellipse(0,0,4)
			break
			case 287:
				layer.fill(240-this.crit*240,240,240,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(180-this.crit*180,180,240,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 288:
				layer.fill(200-this.crit*200,240,200+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,45*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,200,160+this.crit*80,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,22.5*(1-this.time/this.base.time))
			break
			case 289:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.fill(225,225,50,this.fade)
				layer.arc(0,0,2,2,-90,90)
				layer.fill(250,125,0,this.fade)
				layer.arc(0,0,2,2,90,270)
			break
			case 290:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.fill(200-this.crit*150,this.crit*250,this.crit*250,this.fade)
				layer.ellipse(0,0,2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,90-this.fade*90)
				}
			break
			case 291:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.125)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,2.25)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3.75)
			break
			case 292:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.triangle(-5,-1,-5,1,-7,0)
				layer.triangle(5,-1,5,1,7,0)
				layer.triangle(-1,-5,1,-5,0,-7)
				layer.triangle(-1,5,1,5,0,7)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				layer.triangle(-1,-1,1,-1,0,-4)
				layer.triangle(-1,1,1,1,0,4)
			break
			case 293:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(255-this.crit*200,200+this.crit*100,200+this.crit*100,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,405-this.fade*405)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
				}
			break
			case 294:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rect(0,-6,6,3)
				layer.rect(0,-5,2,5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 295:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,6,8,8,this.position.x+this.timer)
				layer.fill(225,this.fade)
				regPoly(layer,0,0,6,4,4,this.position.x+this.timer)
			break
			case 296:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.quad(-1,0,0,-5,1,0,0,5)
			break
			case 297:
				layer.stroke(100-this.crit*100,this.crit*250,100+this.crit*150,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(100-this.crit*100,this.crit*250,100+this.crit*150,this.fade*this.shocks[a][2])
					layer.arc(0,0,this.shocks[a][1]/3,this.shocks[a][1]/3,this.shocks[a][0],this.shocks[a][0]+60)
				}
			break
			case 298:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				layer.fill(100,250,100,this.fade)
				layer.ellipse(0,0,3)
			break
			case 299:
				layer.fill(250,this.fade)
				layer.ellipse(0,0,20)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,7)
				layer.rotate(45)
				layer.rect(0,0,7)
			break
			case 300:
				layer.stroke(240-this.crit*240,80+this.crit*160,80+this.crit*160,this.fade)
				layer.strokeWeight(4)
				layer.line(0,0,0,-this.extent)
				layer.stroke(240-this.crit*240,120+this.crit*120,40+this.crit*180,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(240-this.crit*240,160+this.crit*80,this.crit*200,this.fade)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
				layer.stroke(240-this.crit*240,200+this.crit*40,this.crit*220,this.fade)
				layer.strokeWeight(1)
				layer.line(0,0,0,-this.extent)
			break
			case 301:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,3)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,9)
				layer.rotate(this.timer)
				layer.fill(125,this.fade)
				layer.ellipse(0,-10,8)
				layer.ellipse(0,10,8)
				layer.ellipse(-10,0,8)
				layer.ellipse(10,0,8)
				layer.fill(75,this.fade)
				layer.ellipse(0,-10,4)
				layer.ellipse(0,10,4)
				layer.ellipse(-10,0,4)
				layer.ellipse(10,0,4)
				layer.fill(250,this.fade)
				layer.rect(0,0,20)
			break
			case 302:
				layer.rotate(this.spin)
				layer.stroke(225,225,175,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,-2.5,12,12)
				layer.stroke(225,225,175,this.fade*0.5)
				layer.strokeWeight(4)
				layer.ellipse(0,-2.5,12,12)
				layer.strokeWeight(3)
				layer.stroke(200-this.crit*200,200+this.crit*50,200+this.crit*50,this.fade)
				layer.arc(0,0,18,18,-60,240)
				layer.line(-9,2,-9,-2)
				layer.line(9,2,9,-2)
				layer.line(-2,9,2,9)
				layer.stroke(160,120,60,this.fade)
				layer.strokeWeight(2)
				layer.arc(0,0,18,18,240,300)
			break
			case 303:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,4)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,8)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,12)
				layer.fill(200,this.fade)
				regPoly(layer,0,0,5,12,12,this.time*5+36)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,5,12,12,this.time*5)
			break
			case 304:
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,14)
				}
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.scale(sqrt(this.damage/this.base.damage))
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(237,201,175,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,4,1.8,1.8,6,6,this.direction+this.position.x)
			break
			case 305:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				layer.ellipse(-2,0,2)
				layer.ellipse(2,0,2)
			break
			case 306:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,250,150,this.fade)
				layer.quad(-3,-3,0.5,-0.5,3,3,-0.5,0.5)
				layer.quad(-3,3,0.5,0.5,3,-3,-0.5,-0.5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 307:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,3)
				layer.rotate(-15)
				layer.rect(0,0,0.75,4.5)
				layer.rotate(30)
				layer.rect(0,0,0.75,4.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 308:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(225-this.crit*200,225,25+this.crit*200,this.fade)
				layer.quad(-3,0,3,-2,3,0,-3,2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 309:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(80,this.fade)
				layer.rect(0,-6,6,3)
				layer.quad(-1,-5.5,1,-5.5,2,-6,-2,-6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 310:
				layer.stroke(255-this.crit*150,150+this.crit*100,50+this.crit*200,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				layer.strokeJoin(ROUND)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,150+this.crit*100,50+this.crit*200,this.fade*this.shocks[a][2])
					layer.triangle(
						0,0,
						lsin(this.shocks[a][0])*60,
						lcos(this.shocks[a][0])*60,
						lsin(this.shocks[a][1])*60,
						lcos(this.shocks[a][1])*60
					)
				}
				layer.strokeJoin(MITER)
			break
			case 313:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(80,240,120,this.fade)
				layer.quad(-2.5,0,0,-1,2.5,0,0,1)
				layer.quad(-1,0,0,-2.5,1,0,0,2.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 314:
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,14)
				}
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(250,150,50,this.fade)
				layer.ellipse(0,0,4)
			break
			case 315:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2.4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3.6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,8,8,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3.2)
			break
			case 316:
				layer.fill(240-this.crit*200,240,40+this.crit*200,(6*this.fade-5))
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,(6*this.fade-5))
				layer.rect(0,4.5,1,9)
				layer.fill(240-this.crit*200,80,40+this.crit*200,(6*this.fade-5))
				layer.rect(0,3,1,6)
				layer.fill(80,(6*this.fade-5))
				layer.ellipse(0,-12,6,8)
				layer.fill(120,120+this.crit*200,120+this.crit*200,(6*this.fade-5))
				layer.ellipse(0,0,9,24)
				layer.fill(100,100+this.crit*200,100+this.crit*200,(6*this.fade-5))
				layer.ellipse(0,0,6,20)
				layer.fill(25,225,250,(6*this.fade-5))
				layer.ellipse(0,0,5)
			break
			case 317:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(225,225,0,this.fade)
				layer.quad(0,-1,-3,1,0,0,3,1)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 318:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.direction)
				layer.fill(100,100+this.crit*150,100+this.crit*150,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rect(0,-6,6,12)
					layer.rotate(120)
				}
				layer.fill(250,this.fade)
				regPoly(layer,0,0,8,10,10,22.5)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,8)
			break
			case 319:
				layer.fill(200-this.crit*200,240,200+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,120*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,180,160+this.crit*80,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
			break
			case 320:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,250,0,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.triangle(-1,0,1,0,0,-4)
			break
			case 321:
				layer.fill(160-this.crit*160,200,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,150+this.crit*50,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 322:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,6,3)
				layer.ellipse(0,0,3,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 323:
				layer.rotate(-this.direction)
				if(this.crit==1){
					layer.fill(50,255,255,this.fade*0.5)
					layer.ellipse(0,0,10)
				}
				if(this.stopAnim>0){
					layer.fill(240-this.crit*240,240,240,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(200-this.crit*200,200,200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(160-this.crit*160,160,160,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(200,250,200,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
			break
			case 324:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				layer.fill(100,250,100,this.fade)
				layer.arc(0,0,3,3,-90,90)
				layer.fill(250,100,250,this.fade)
				layer.arc(0,0,3,3,90,270)
			break
			case 325:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,0,0,this.fade*0.2)
				layer.ellipse(0,0,9)
				layer.ellipse(0,0,7)
				layer.ellipse(0,0,5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 326:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				layer.fill(240-this.crit*200,this.crit*240,this.crit*240,this.fade)
				layer.ellipse(0,0,4,10)
				layer.ellipse(0,0,8,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*6-5)
					layer.ellipse(0,0,180-(this.fade*6-5)*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*6-5)
					layer.ellipse(0,0,120-(this.fade*6-5)*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*6-5)
					layer.ellipse(0,0,60-(this.fade*6-5)*60)
				}
			break
			case 327:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				layer.fill(100,250,100,this.fade)
				layer.ellipse(0,0,3)
				layer.ellipse(-1.5,0,2)
				layer.ellipse(1.5,0,2)
				layer.ellipse(0,-1.5,2)
				layer.ellipse(0,1.5,2)
			break
			case 328:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,10,10,this.position.x+this.timer)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,4)
				layer.rect(-2,0,2)
				layer.rect(2,0,2)
			break
			case 329:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(149-this.crit*140,219+this.crit*20,186+this.crit*60,this.fade*min(1,this.timer/90))
				layer.ellipse(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 330:
				layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*60,
						lcos(this.shocks[a][0])*60,
						lsin(this.shocks[a][1])*60,
						lcos(this.shocks[a][1])*60
					)
				}
				layer.noStroke()
				layer.fill(125,175,225,this.fade)
				layer.ellipse(60*lsin(this.time),60*lcos(this.time),8)
				layer.ellipse(-60*lsin(this.time),-60*lcos(this.time),8)
				layer.ellipse(60*lcos(this.time),-60*lsin(this.time),8)
				layer.ellipse(-60*lcos(this.time),60*lsin(this.time),8)
				layer.ellipse(60*lsin(this.time+10),60*lcos(this.time+10),8)
				layer.ellipse(-60*lsin(this.time+10),-60*lcos(this.time+10),8)
				layer.ellipse(60*lcos(this.time+10),-60*lsin(this.time+10),8)
				layer.ellipse(-60*lcos(this.time+10),60*lsin(this.time+10),8)
			break
			case 331:
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(240,this.fade)
				layer.ellipse(0,0,4)
				layer.fill(40,this.fade)
				layer.ellipse(0,0,3)
			break
			case 332:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(80,this.fade)
				layer.quad(0,-2.5,-2.5,0,0,2.5,2.5,0)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
			break
			case 333:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(100,this.fade)
				layer.rect(0,-6,6,3)
				layer.fill(25,this.fade)
				layer.rect(0,-6,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
			break
			case 334:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(100,this.fade)
				layer.rect(0,-5,2,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
			break
			case 335:
				layer.fill(200-this.crit*200,240,200+this.crit*40,this.fade*0.25)
				layer.ellipse(0,0,60)
				layer.fill(160-this.crit*160,200,160+this.crit*80,this.fade*0.25)
				layer.ellipse(0,0,30)
			break
			case 336:
				layer.fill(120-this.crit*120,160+this.crit*80,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(80-this.crit*80,120+this.crit*80,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40-this.crit*40,80+this.crit*80,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(50,100,150,this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(50,100,150,this.fade*0.8)
					layer.ellipse(0,0,30-this.fade*30)
				}
			break
			case 337:
				layer.scale(0.5)
				layer.fill(80,120,60,this.fade)
				layer.ellipse(0,0,20)
				regStar(layer,0,0,5,24,24,15,15,this.position.x+this.position.y)
				regStar(layer,0,0,5,15,15,30,30,this.position.x+this.position.y)
				layer.fill(80,120,60,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,5,16,16,10,10,this.position.x+this.position.y)
				regStar(layer,0,0,5,10,10,20,20,this.position.x+this.position.y)
			break
			case 338:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(30,150,30,this.fade)
				layer.ellipse(0,0,4)
				layer.fill(240,40,40,this.fade)
				layer.ellipse(0,0,2)
			break
			case 339:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(100,200,250,this.fade)
				layer.rect(0,4,2,2)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 340:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(100,250,150,this.fade)
				layer.rect(0,4,2,2)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 341:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.ellipse(-1.5,0,1.5)
			break
			case 342:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.25,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1.25,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1.25,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3.5)
			break
			case 343:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,6,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.ellipse(-1.5,0,1.5)
			break
			case 344:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,3)
				for(let a=0,la=3;a<la;a++){
					layer.triangle(-0.5,-1,0.5,-1,0,-3)
					layer.rotate(120)
				}
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(270-this.fade*270)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(180-this.fade*180)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(90-this.fade*90)*(this.fail?0.5:1))
				}
			break
			case 345:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,250,this.fade)
				layer.quad(-4,0,0,-1,1,0,0,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
			break
			case 346:
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(200-this.crit*200,200,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*160,160,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(160,200,200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 347:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,175,200,this.fade)
				layer.quad(-4,0,0,-1,1,0,0,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
			break
			case 348: case 408:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(250,150,255,this.fade)
				layer.ellipse(0,0,3,1.5)
			break
			case 349:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,6+(this.timer-30)*4)
				}
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,6+(this.timer-40)*4)
				}
				/*if(this.timer>435&&this.timer<440){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-35)/5))
					layer.ellipse(0,0,6+(this.timer-35)*4)
				}*/
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				//layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*min(1,this.timer/45))
				layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(192-this.fade*192)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(128-this.fade*128)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(64-this.fade*64)*(this.fail?0.25:1))
				}
			break
			case 350:
				layer.fill(240-this.crit*200,120+this.crit*200,240+this.crit*40,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,120+this.crit*200,240+this.crit*40,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,120+this.crit*200,240+this.crit*40,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,200,250,this.fade)
				layer.quad(-4,0,0,-1,1,0,0,4)
				layer.fill(200,250,200,this.fade)
				layer.ellipse(0,0,3)
			break
			case 351: case 524: case 534: case 537: case 547:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(240-this.crit*200,240+this.crit*200,40+this.crit*200,this.fade)
				layer.ellipse(0,0,5,16)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,195-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,130-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,65-this.fade*80)
				}
			break
			case 352:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.25,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1.25,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1.25,4)
				layer.fill(30,150,30,this.fade)
				layer.ellipse(0,0,6)
				layer.fill(240,40,40,this.fade)
				layer.quad(-3,0,0,-3,3,0,0,3)
				layer.fill(240,40,40,this.fade)
				layer.ellipse(0,0,3)
			break
			case 353:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rotate(this.time*4)
				layer.rect(0,0,3,6)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,375-this.fade*375)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,250-this.fade*250)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,125-this.fade*125)
				}
			break
			case 354:
				layer.stroke(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
				layer.strokeWeight(1.5)
	            layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade*0.1)
				layer.ellipse(0,0,20)
				layer.noStroke()
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,5,2,10)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,4,3,8)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,9)
			break
			case 355:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(200,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,2)
			break
			case 356:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,13)
				layer.fill(250-this.crit*200,200,this.crit*250,this.fade)
				layer.quad(0,-5,-5,0,0,5,5,0)
				layer.fill(0,this.fade)
				layer.rect(0,2,1,1)
				layer.rect(0,-1,1,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,80+this.crit*200,this.fade)
					layer.ellipse(0,0,405-this.fade*405)
					layer.fill(240-this.crit*200,200,60+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
				}
			break
			case 357:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,1.5)
			break
			case 358:
				layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.strokeWeight(1.2)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)
				layer.stroke(250,this.fade)
				layer.strokeWeight(0.6)
				layer.line(0,8,0,-this.extent)
			break
			case 359: case 473:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.timer*4)
				layer.fill(60,this.fade)
				for(let a=0,la=3;a<la;a++){
					layer.rotate(120)
					layer.rect(0,0,13,1)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,60+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,180,50+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 360:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2.5)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,5)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,7.5)
				}
				layer.fill(150,225,225,this.fade)
				regStar(layer,0,0,3,2.5,2.5,10,10,this.direction+this.position.x)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,7.5)
				//layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*min(1,this.timer/45))
				layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(300-this.fade*300)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(200-this.fade*200)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(100-this.fade*100)*(this.fail?0.25:1))
				}
			break
			case 361:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
				layer.fill(150,225,225,this.fade)
				layer.ellipse(0,0,3)
			break
			case 362:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.fill(240,this.fade)
				layer.rect(0,0,6,1.5)
				layer.rect(0,-3,6,1.5)
				layer.rect(0,3,6,1.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 364: case 436:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(150,250,150,this.fade)
				layer.stroke(255,this.fade)
				layer.strokeWeight(1)
				layer.quad(-2,0,0,-2,2,0,0,2)
			break
			case 366:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,160+this.crit*80,160+this.crit*80,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,120+this.crit*120,120+this.crit*120,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80+this.crit*160,80+this.crit*160,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250-this.crit*200,140+this.crit*80,160+this.crit*80,this.fade)
				regStar(layer,0,0,5,9,9,3,3,this.timer)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				if(!this.active&&this.fade<1){
					layer.fill(250-this.crit*200,140+this.crit*80,160+this.crit*80,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 368:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(220-this.crit*200,200,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(200-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,6+(this.timer-30)*4)
				}
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,6+(this.timer-40)*4)
				}
				layer.fill(240,220,0,this.fade)
				regStar(layer,0,0,3,1.5,1.5,8,8,this.direction+this.position.x)
				layer.fill(20,this.fade)
				regStar(layer,0,0,3,1.5,1.5,8,8,this.direction+60+this.position.x)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				//layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*min(1,this.timer/45))
				layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(192-this.fade*192)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(128-this.fade*128)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(64-this.fade*64)*(this.fail?0.25:1))
				}
			break
			case 369:
				layer.fill(200-this.crit*200,80+this.crit*120+this.color*80,120+this.crit*120-this.color*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,40*(1-this.time/this.base.time))
				layer.fill(200-this.crit*200,120+this.crit*120+this.color*80,120+this.crit*120-this.color*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,20*(1-this.time/this.base.time))
			break
			case 370:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4.8,15.2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,186-this.fade*186)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,124-this.fade*124)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,62-this.fade*62)
				}
			break
			case 371:
				layer.fill(100-this.crit*100,160,60+this.crit*180,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(80-this.crit*80,120,20+this.crit*220,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 372:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,6+(this.timer-30)*4)
				}
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,6+(this.timer-40)*4)
				}
				layer.fill(240,135,30,this.fade)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.ellipse(0,0,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.rotate(-this.direction-this.position.x)
				for(let a=0,la=3;a<la;a++){
					layer.rotate(120)
					layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
					layer.rect(0,-1.25,1,2.5)
					layer.fill(250,this.fade)
					layer.quad(-0.5,-5,0.5,-5,0.6,-4,-0.6,-4)
				}
				//layer.fill(160-this.crit*160,160+this.crit*80,160+this.crit*80,this.fade*min(1,this.timer/45))
				layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(192-this.fade*192)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(128-this.fade*128)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(64-this.fade*64)*(this.fail?0.25:1))
				}
			break
			case 374:
				layer.fill(200-this.crit*200+this.color*40,240-this.color*40,240+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160+this.color*40,200-this.color*40,200+this.crit*80,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 375:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,5,3,3,10,10,this.direction+this.position.x)
				layer.fill(0,this.crit*250,this.crit*250,this.fade)
				for(let a=0,la=5;a<la;a++){
					layer.rotate(360/la)
					layer.ellipse(0,-3,2)
				}
			break
			case 376: case 520:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.fill(0,this.crit*250,this.crit*250,this.fade)
				layer.rect(0,0,2.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(135-this.fade*135)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(90-this.fade*90)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(45-this.fade*45)*(this.fail?0.25:1))
				}
			break
			case 377:
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,300-this.fade*300)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,200-this.fade*200)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
				}
			break
			case 378: case 565:
				layer.fill(40-this.crit*40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40-this.crit*40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40-this.crit*40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120-this.crit*120,240,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(120-this.crit*120,240,120+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(80-this.crit*80,240,80+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
					layer.fill(40-this.crit*40,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,50-this.fade*50)
				}
			break
			case 379:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(240-this.crit*200,240+this.crit*200,40+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.rect(0,0,2,22)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 380:
				layer.stroke(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
				layer.strokeWeight(1)
	            layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade*0.1)
				layer.ellipse(0,0,7)
				layer.noStroke()
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.ellipse(-1.5,0,1.5)
			break
			case 381:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,5,1.5,10)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,4,1.5,8)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,3,1.5,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				layer.ellipse(-2,0,2)
			break
			case 382:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.stroke(250,225,25,this.fade)
				layer.strokeWeight(1)
				layer.line(1,1,-1,-1)
			break
			case 383:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(100,255,0,this.fade*0.5)
				layer.ellipse(0,0,10)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,16,4,4,0)
				regStar(layer,0,0,5,7,7,1,1,this.time*3)
			break
			case 384: case 466:
				layer.fill(240-this.crit*200,240,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(200-this.crit*160,200,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*120,160,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade*0.5)
				layer.ellipse(0,0,6,20)
				layer.ellipse(0,0,5,16)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,160+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,140+this.crit*200,this.fade)
					layer.ellipse(0,0,160-this.fade*160)
					layer.fill(240-this.crit*200,80,120+this.crit*200,this.fade)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 385:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*5)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*5)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*5)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade*5)
				layer.ellipse(0,0,6,20)
				layer.stroke(200,this.fade*5)
				layer.strokeWeight(0.5)
				layer.noFill()
				layer.ellipse(0,0,5)
				layer.ellipse(0,0,2.5)
				layer.noStroke()
				if(!this.active&&this.fade<0.2){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*5)
					layer.ellipse(0,0,240-(this.fade*5)*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*5)
					layer.ellipse(0,0,160-(this.fade*5)*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*5)
					layer.ellipse(0,0,80-(this.fade*5)*80)
				}
				if(!this.active&&this.fade>=0.8&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*5-4)
					layer.ellipse(0,0,240-(this.fade*5-4)*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*5-4)
					layer.ellipse(0,0,160-(this.fade*5-4)*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*5-4)
					layer.ellipse(0,0,80-(this.fade*5-4)*80)
				}
			break
			case 386:
				layer.rotate(this.position.y*14+this.time*6)
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.quad(-10*(1-this.time/this.base.time),0,0,-40*(1-this.time/this.base.time),10*(1-this.time/this.base.time),0,0,40*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
				layer.quad(-5*(1-this.time/this.base.time),0,0,-20*(1-this.time/this.base.time),5*(1-this.time/this.base.time),0,0,20*(1-this.time/this.base.time))
			break
			case 387:
				layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time*0.5)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 388:
				layer.fill(150,250,250,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,50*(1-this.time/this.base.time))
				layer.fill(250-this.crit*100,250-this.crit*100,250,this.fade*this.time/this.base.time*0.5)
				layer.ellipse(0,0,40*(1-this.time/this.base.time))
			break
			case 389: case 527:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,7.5)
				layer.rotate(this.time*6)
				layer.fill(200,this.fade)
				layer.rect(0,-7,2,6)
				layer.rotate(this.time*-6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,12)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,4)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,375-this.fade*375)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,250-this.fade*250)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,125-this.fade*125)
				}
			break
			case 392: case 509:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,5/3)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,10/3)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,5)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,4+(this.timer-30)*8/3)
				}
				/*if(this.timer>45&&this.timer<50){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-45)/5))
					layer.ellipse(0,0,4+(this.timer-35)*3)
				}*/
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,4+(this.timer-40)*8/3)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				regStar(layer,0,0,3,1,1,6,6,this.direction+this.position.x)
				switch(this.tick){
					case 0:
						layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
						//layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*min(1,this.timer/45))
					break
					case 1:
						layer.fill(...[[100-this.crit*50,225,75+this.crit*175],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
						//layer.fill(100-this.crit*50,225,75+this.crit*175,this.fade*min(1,this.timer/45))
					break
					case 2:
						layer.fill(...[[75-this.crit*25,100+this.crit*125,225+this.crit*25],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
						//layer.fill(75-this.crit*25,100+this.crit*125,225+this.crit*25,this.fade*min(1,this.timer/45))
					break
				}
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(150-this.fade*150)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(100-this.fade*100)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(50-this.fade*50)*(this.fail?0.25:1))
				}
			break
			case 396:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,2+lsin(this.timer*12)*1.5)
			break
			case 398:
				layer.stroke(255-this.crit*150,255,200+this.crit*50,this.fade)
				layer.strokeWeight(4)
				layer.noFill()
				layer.ellipse(0,0,72)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,255,200+this.crit*50,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*36,
						lcos(this.shocks[a][0])*36,
						0,0
					)
					layer.line(
						lsin(this.shocks[a][1])*36,
						lcos(this.shocks[a][1])*36,
						0,0
					)
				}
			break
			case 402:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(200,this.fade)
				layer.rotate(this.time*8)
				for(let a=0,la=3;a<la;a++){
					layer.quad(-2,0,0,-12,2,0,0,12)
					layer.rotate(120)
				}
				layer.rotate(this.time*-8)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,9)
				layer.fill(200,this.fade)
				layer.ellipse(0,0,6)
			break
			case 403:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(50,255,255,this.fade)
				layer.ellipse(0,0,3,1.5)
			break
			case 404:
				layer.rotate(-this.direction)
				layer.fill(250,this.fade)
				for(let a=0,la=this.past.length-1;a<la;a++){
					let w1=map(a,0,la+1,1,6)
					let w2=map(a+1,0,la+1,1,6)
					let an=atan2(this.past[a+1][0]-this.past[a][0],this.past[a+1][1]-this.past[a][1])
					let dx1=lcos(an)*w1/2
					let dy1=lsin(an)*w1/2
					let dx2=lcos(an)*w2/2
					let dy2=lsin(an)*w2/2
					layer.quad(
						this.past[a][0]-this.position.x+dx1,this.past[a][1]-this.position.y-dy1,
						this.past[a][0]-this.position.x-dx1,this.past[a][1]-this.position.y+dy1,
						this.past[a+1][0]-this.position.x-dx2,this.past[a+1][1]-this.position.y+dy2,
						this.past[a+1][0]-this.position.x+dx2,this.past[a+1][1]-this.position.y-dy2
					)
				}
				for(let a=0,la=12;a<la;a++){
					layer.fill(100,200,100+this.crit*150,this.fade*0.1)
					layer.ellipse(0,0,22-a)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				layer.stroke(250,this.fade)
				layer.strokeWeight(1)
				layer.noFill()
				layer.ellipse(0,0,14)
			break
			case 405:
				layer.fill(255,this.fade)
				layer.ellipse(0,4,26,18)
				layer.rect(0,-4,8,10,2)
				layer.fill(100,210,0,this.fade)
				layer.ellipse(0,4,24,16)
				layer.rect(0,-4,6,8,2)
			break
			case 406:
				layer.stroke(160-this.crit*160,40+this.crit*200,240,this.fade*5-4)
				layer.strokeWeight(1.8)
				layer.line(0,4,0,-this.extent)
				layer.stroke(160-this.crit*160,40+this.crit*120,160+this.crit*80,this.fade*5-4)
				layer.strokeWeight(1.5)
				layer.line(0,4,0,-this.extent)
				layer.stroke(160-this.crit*160,40,80+this.crit*160,this.fade*5-4)
				layer.strokeWeight(1.2)
				layer.line(0,4,0,-this.extent)
				layer.stroke(250,this.fade)
				layer.strokeWeight(0.9)
				layer.line(0,4,0,-this.extent)
				layer.noStroke()
				layer.fill(240-this.crit*200,160,120+this.crit*120,this.fade)
				layer.ellipse(0,-this.extent,(150-this.fade*150))
				layer.fill(240-this.crit*200,100,120+this.crit*120,this.fade)
				layer.ellipse(0,-this.extent,(100-this.fade*100))
				layer.fill(240-this.crit*200,40,120+this.crit*120,this.fade)
				layer.ellipse(0,-this.extent,(50-this.fade*50))
			break
			case 407:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
				layer.triangle(-0.5,-1,0.5,-1,0,-2.5)
			break
			case 409:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,8,1,16)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
			break
			case 410:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.3125)
				layer.fill(240-this.crit*200,120,40+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,2.625)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4.375)
			break
			case 411:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,5,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,4)
				layer.ellipse(-2,0,2)
			break
			case 412:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(200,this.fade*0.5)
				regPoly(layer,0,0,16,5,5,0)
				//layer.fill(240-this.crit*200,120,this.crit*200,this.fade*this.time/this.base.time)
				layer.fill(240-this.crit*200,120+this.crit*60,this.crit*240,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,6*(0.8+0.2*lsin(this.time*12)))
				//layer.fill(240-this.crit*200,180,this.crit*200,this.fade*this.time/this.base.time)
				layer.fill(240-this.crit*200,180+this.crit*60,this.crit*240,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,3*(0.8+0.2*lsin(this.time*12)))
			break
			case 413:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x*4)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,6,4,4,30)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,1,7)
				layer.rotate(60)
				layer.rect(0,0,1,7)
				layer.rotate(60)
				layer.rect(0,0,1,7)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,210-this.fade*210)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,140-this.fade*140)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,70-this.fade*70)
				}
			break
			case 414: case 451: case 476: case 511:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.ellipse(-1.5,0,1.5)
				layer.stroke(200,50,50,this.fade)
				layer.strokeWeight(1)
				layer.line(-1,-1,1,1)
			break
			case 416:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,7.5)
				layer.fill(240-this.crit*200,this.crit*240,this.crit*240,this.fade)
				layer.ellipse(0,0,3,7.5)
				layer.ellipse(0,0,6,3)
				if(this.detTimer>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(150-this.detTimer*15)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(100-this.detTimer*10)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(50-this.detTimer*5)*(this.fail?0.25:1))
				}
			break
			case 417:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,6+(this.timer-30)*4)
				}
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,6+(this.timer-40)*4)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.rotate(this.direction+this.position.x)
				layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(-1,0,2)
				layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200],[150,150,150]][this.timer>35||this.timer>=30&&this.timer<33?(this.dets>1?0:2):1],this.fade)
				layer.ellipse(1,0,2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*0.8)
					layer.ellipse(0,0,(192-this.fade*192)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*0.8)
					layer.ellipse(0,0,(128-this.fade*128)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*0.8)
					layer.ellipse(0,0,(64-this.fade*64)*(this.fail?0.25:1))
				}
				if(this.detTimer>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(192-this.detTimer*19.2)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(128-this.detTimer*12.8)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(64-this.detTimer*6.4)*(this.fail?0.25:1))
				}
			break
			case 418:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,3)
				layer.rect(0,0,1,4)
				layer.rect(0,0,4,1)
			break
			case 419:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(255,150,150,this.fade)
				layer.ellipse(0,0,3,1.5)
			break
			case 420:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.stroke(250,this.fade)
				layer.strokeWeight(0.5)
				layer.noFill()
				layer.ellipse(0,0,2.5,6)
				layer.rotate(120)
				layer.ellipse(0,0,2.5,6)
				layer.rotate(120)
				layer.ellipse(0,0,2.5,6)
			break
			case 421:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,12,1,24)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,9,1,18)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,6,1,12)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3,4)
				layer.quad(-0.5,-2.5,0,0,0.5,-2.5,0,-3)
			break
			case 422:
				layer.fill(200-this.crit*200,160,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,150+this.crit*50,this.crit*200,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 423:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.ellipse(0,0,4.5,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 425:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rotate(this.position.x*4)
				layer.rect(0,0,1,8)
				layer.beginShape()
				layer.vertex(-3,-2.7)
				layer.vertex(-3,2.7)
				layer.bezierVertex(-4.25,1.2,-4.25,-1.2,-3,-2.7)
				layer.endShape()
				layer.beginShape()
				layer.vertex(3,-2.7)
				layer.vertex(3,2.7)
				layer.bezierVertex(4.25,1.2,4.25,-1.2,3,-2.7)
				layer.endShape()
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,210-this.fade*210)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,140-this.fade*140)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,70-this.fade*70)
				}
			break
			case 427:
				layer.scale(this.scale)
				layer.stroke(255-this.crit*150,100+this.crit*150,100+this.crit*150,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,100+this.crit*150,100+this.crit*150,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*48,
						lcos(this.shocks[a][0])*48,
						lsin(this.shocks[a][1])*24,
						lcos(this.shocks[a][1])*24
					)
				}
			break
			case 430:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,5,16)
				layer.fill(240,40,40,this.fade)
				layer.ellipse(0,0,3,10)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,120,this.crit*200,this.fade)
					layer.ellipse(0,0,195-this.fade*240)
					layer.fill(240-this.crit*200,80,this.crit*200,this.fade)
					layer.ellipse(0,0,130-this.fade*160)
					layer.fill(240-this.crit*200,40,this.crit*200,this.fade)
					layer.ellipse(0,0,65-this.fade*80)
				}
			break
			case 431:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,16,4,4,0)
				layer.rotate(this.position.x*3)
				layer.stroke(225-this.crit*175,75+this.crit*175,75+this.crit*175,this.fade)
				layer.strokeWeight(1)
				layer.noFill()
				layer.arc(0,1.5,8,6,-165,-15)
			break
			case 432: case 480: case 541:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.quad(-3,-3,0.5,-0.5,3,3,-0.5,0.5)
				layer.quad(-3,3,0.5,0.5,3,-3,-0.5,-0.5)
				layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade)
				layer.strokeWeight(1)
				layer.noFill()
				layer.ellipse(0,0,5)
			break
			case 433: case 481:
				layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade)
				layer.strokeWeight(3)
				layer.noFill()
				layer.ellipse(0,0,120)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade*this.shocks[a].fade)
					for(let b=0,lb=this.shocks[a].branches.length;b<lb;b++){
						layer.line(
							this.shocks[a].branches[b].origin[0],
							this.shocks[a].branches[b].origin[1],
							this.shocks[a].branches[b].end[0],
							this.shocks[a].branches[b].end[1]
						)
					}
				}
			break
			case 434:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 435:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,6+(this.timer-30)*4)
				}
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,6+(this.timer-40)*4)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(0,0,3)
				layer.rotate(this.direction+this.position.x)
				layer.triangle(-1,0,1,0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(192-this.fade*192)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(128-this.fade*128)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(64-this.fade*64)*(this.fail?0.25:1))
				}
			break
			case 438:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,80,160+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,120,200+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(250-this.crit*250,125+this.crit*125,150+this.crit*100,this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(0,0,192-this.fade*192)
					layer.fill(240-this.crit*200,100,180+this.crit*200,this.fade)
					layer.ellipse(0,0,128-this.fade*128)
					layer.fill(240-this.crit*200,160,240+this.crit*200,this.fade)
					layer.ellipse(0,0,64-this.fade*64)
				}
			break
			case 439: case 497: case 529:
				layer.noFill()
				if(this.crit==1){
					layer.stroke(100,250,250,this.fade*0.5)
					layer.strokeWeight(6)
					layer.ellipse(0,0,8)
				}
				layer.stroke(250,this.fade)
				layer.strokeWeight(4)
				layer.ellipse(0,0,8)
			break
			case 440:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(255,255,150,this.fade)
				layer.rect(-1,0,1,0,0,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(255,255,150,this.fade)
				layer.rect(0,0,3,1)
				layer.rect(0,0,1,3)
			break
			case 441:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(255,175,100,this.fade)
				layer.rect(-1,0,1,0,0,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(255,175,100,this.fade)
				layer.rect(0,0,3,1)
				layer.rect(0,0,1,3)
			break
			case 442:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(255,255,150,this.fade)
				layer.rect(-1,0,1,0,0,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(255,255,150,this.fade)
				layer.rect(0,0,3,1)
				layer.rect(0,0,1,3)
			break
			case 443:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.125,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1.125,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1.125,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,2.5)
			break
			case 444:
				layer.fill(250-this.crit*150,250,250,this.fade)
				layer.beginShape()
				layer.vertex(-10,0)
				layer.bezierVertex(-2.5,-25,2.5,-25,10,0)
				layer.bezierVertex(2.5,-20,-2.5,-20,-10,0)
				layer.endShape()
			break
			case 445:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,5,16)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,195-this.fade*195)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,130-this.fade*130)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,65-this.fade*65)
				}
			break
			case 446:
				layer.stroke(240-this.crit*200,40,40+this.crit*200,this.fade)
				layer.strokeWeight(0.9)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,80,80+this.crit*160,this.fade)
				layer.strokeWeight(0.75)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,120,120+this.crit*120,this.fade)
				layer.strokeWeight(0.6)
				layer.line(0,8,0,-this.extent)
				layer.stroke(250,this.fade)
				layer.strokeWeight(0.45)
				layer.line(0,8,0,-this.extent)
			break
			case 447: case 475:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(200-this.crit*180,200,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(160-this.crit*160,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.quad(0,0,-0.5,-1.5,0,-3,0.5,-1.5)
				layer.quad(0,0,-0.5,1.5,0,3,0.5,1.5)
				layer.fill(250-this.crit*200,250,this.crit*200,this.fade)
				layer.quad(0,0,-1.5,-0.5,-3,0,-1.5,0.5)
				layer.quad(0,0,1.5,-0.5,3,0,1.5,0.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,200,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(270-this.fade*270)*(this.fail?0.5:1))
					layer.fill(200-this.crit*180,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(180-this.fade*180)*(this.fail?0.5:1))
					layer.fill(160-this.crit*160,120,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(90-this.fade*90)*(this.fail?0.5:1))
				}
			break
			case 448:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,240,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,220,220,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,200,200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,225+this.crit*25,225+this.crit*25,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,6+(this.timer-30)*4)
				}
				if(this.timer>45&&this.timer<50){
					layer.fill(225-this.crit*175,225+this.crit*25,225+this.crit*25,this.fade*(1-(this.timer-35)/5))
					layer.ellipse(0,0,6+(this.timer-45)*4)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(...[[50,50,50+this.crit*200],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(0,0,3)
				layer.fill(...[[250-this.crit*250,200-this.crit*150,200+this.crit*50],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(0,0,2)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,240,this.fade)
					layer.ellipse(0,0,(192-this.fade*192)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,240,this.fade)
					layer.ellipse(0,0,(128-this.fade*128)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,240,this.fade)
					layer.ellipse(0,0,(64-this.fade*64)*(this.fail?0.25:1))
				}
			break
			case 449:
				layer.fill(240-this.crit*200,240,200+this.crit*40,this.fade*this.time/this.base.time*0.25)
				layer.ellipse(0,0,90*(1-this.time/this.base.time))
				layer.fill(200-this.crit*200,240,200+this.crit*40,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,60*(1-this.time/this.base.time))
				layer.fill(160-this.crit*160,200,160+this.crit*80,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,30*(1-this.time/this.base.time))
			break
			case 452:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.25,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1.25,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1.25,4)
				layer.fill(30,150,30,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(240,40,40,this.fade)
				layer.quad(-4,0,0,-4,4,0,0,4)
				layer.fill(240,120,40,this.fade)
				layer.ellipse(0,0,5.5)
				layer.fill(240,200,40,this.fade)
				layer.ellipse(0,0,2.5)
			break
			case 453:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,120+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,180,120+this.crit*200,this.fade)
				layer.ellipse(this.past[6][0]-this.position.x,this.past[6][1]-this.position.y,3)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
			break
			case 454: case 465:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.beginShape()
				layer.vertex(0,0)
				layer.vertex(1,-2)
				layer.vertex(3,-3)
				layer.vertex(0,-3)
				layer.vertex(-2,0)
				layer.vertex(0,3)
				layer.vertex(3,3)
				layer.vertex(1,2)
				layer.endShape()
			break
			case 456:
				layer.fill(160,40+this.crit*160,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(160,80+this.crit*120,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160,120+this.crit*80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 457:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x*4)
				layer.fill(250,this.fade)
				regPoly(layer,0,0,6,4,4,0)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(0,0,1,8)
				layer.rotate(60)
				layer.rect(0,0,1,8)
				layer.rotate(60)
				layer.rect(0,0,1,8)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,210-this.fade*210)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,140-this.fade*140)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,70-this.fade*70)
				}
			break
			case 458:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.75)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3.5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,5.25)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,7)
				//layer.fill(0,100+this.crit*125,150+this.crit*100,this.fade)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rotate(this.position.x*4)
				layer.rect(0,0,1,7)
				layer.rect(-2,0,1,6)
				layer.rect(2,0,1,6)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,180-this.fade*180)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,60-this.fade*60)
				}
			break
			case 459:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,0.5,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,0.5,4)
				layer.fill(250,this.fade)
				layer.arc(0,0,3,3,-90,90)
				layer.rect(0,0.5,3,1)
			break
			case 460:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,6,0.5,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,4.5,0.5,9)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,3,0.5,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 461:
				layer.fill(240,40+this.crit*200,80+this.crit*160,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240,40+this.crit*200,120+this.crit*120,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240,40+this.crit*200,160+this.crit*80,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 462:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rotate(this.position.x*4)
				layer.rect(0,0,4)
				//layer.fill(100,this.fade)
				layer.fill(250,this.fade)
				//layer.quad(0,-2,-2,0,0,2,2,0)
				layer.rotate(this.position.x*-8)
				layer.rect(0,0,2)
				if(!this.active&&this.fade<1){
					/*layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,222.5-this.fade*222.5)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,75-this.fade*75)*/
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,210-this.fade*210)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,140-this.fade*140)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,70-this.fade*70)
				}
			break
			case 463: case 464:
				layer.rotate(-this.direction)
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,6)
			break
			case 467:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(125,150,175,this.fade)
				layer.ellipse(0,0,6,2)
				layer.ellipse(0,0,2,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 468:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(240-this.crit*200,this.crit*240,this.crit*240,this.fade*0.25)
				layer.ellipse(0,0,10)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,7.5)
				layer.fill(240-this.crit*200,this.crit*240,this.crit*240,this.fade)
				layer.ellipse(0,0,3,7.5)
				layer.ellipse(0,0,6,3)
				if(this.detTimer>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(150-this.detTimer*15)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(100-this.detTimer*10)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.detTimer*0.08)
					layer.ellipse(0,0,(50-this.detTimer*5)*(this.fail?0.25:1))
				}
			break
			case 469:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4.8,15.2)
				layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade)
				layer.strokeWeight(1)
				layer.noFill()
				layer.ellipse(0,0,5)
				if(!this.active&&this.fade<1){
					layer.stroke(255-this.crit*150,255,100+this.crit*150,this.fade)
					layer.strokeWeight(6-this.fade*6)
					layer.noFill()
					layer.ellipse(0,0,240-this.fade*240)
					layer.ellipse(0,0,160-this.fade*160)
					layer.ellipse(0,0,80-this.fade*80)
				}
			break
			case 470:
				layer.stroke(240-this.crit*240,80+this.crit*160,80+this.crit*160,this.fade)
				layer.strokeWeight(4)
				layer.line(0,0,0,-this.extent)
				layer.stroke(80-this.crit*80,240,80+this.crit*160,this.fade)
				layer.strokeWeight(3)
				layer.line(0,0,0,-this.extent)
				layer.stroke(80-this.crit*80,80+this.crit*160,240,this.fade)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
				layer.stroke(240-this.crit*240,240,240,this.fade)
				layer.strokeWeight(1)
				layer.line(0,0,0,-this.extent)
			break
			case 471:
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,80+this.crit*160,240,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(120-this.crit*120,160+this.crit*80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 472:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*240,240,240,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.5)
				layer.fill(180-this.crit*180,180,240,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,4.5)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,7.5)
				layer.fill(200-this.crit*160,180,240,this.fade)
				layer.ellipse(0,0,3,7.5)
				layer.ellipse(0,0,6,3)
				if(this.detTimer>0){
					layer.stroke(240-this.crit*240,240,240,this.detTimer*0.08)
					layer.ellipse(0,0,(150-this.detTimer*15)*(this.fail?0.25:1))
					layer.stroke(200-this.crit*200,200,200,this.detTimer*0.08)
					layer.ellipse(0,0,(100-this.detTimer*10)*(this.fail?0.25:1))
					layer.stroke(160-this.crit*160,160,160,this.detTimer*0.08)
					layer.ellipse(0,0,(50-this.detTimer*5)*(this.fail?0.25:1))
				}
			break
			case 474: case 518:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rotate(this.position.x*4)
				//layer.rect(0,0,3,8)
				layer.beginShape()
				layer.vertex(-1.5,3.6)
				layer.vertex(-1.5,-3.6)
				layer.vertex(-0.5,-4)
				layer.vertex(0.5,-4)
				layer.vertex(1.5,-3.6)
				layer.vertex(1.5,3.6)
				layer.vertex(0.5,4)
				layer.vertex(-0.5,4)
				layer.endShape()
				if(!this.active&&this.fade<1){
					/*layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(270-this.fade*270)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(180-this.fade*180)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(90-this.fade*90)*(this.fail?0.5:1))*/
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(210-this.fade*210)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(140-this.fade*140)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(70-this.fade*70)*(this.fail?0.5:1))
				}
			break
			case 477: case 478:
				let color=this.rules.medTarget?[100,250,100+this.crit*150]:[250-this.crit*150,250-this.crit*50,250]
				layer.stroke(...color,this.fade)
				layer.strokeWeight(1+this.divergence)
				layer.line(0,-(this.timer-1)*this.deviation,0,-this.extent)
				if(!this.hit){
					layer.stroke(...color,this.fade*0.4)
					layer.line(0,-this.extent,0,-this.extent-this.deviation)
					layer.stroke(...color,this.fade*0.2)
					layer.line(0,-this.extent-this.deviation,0,-this.extent-this.deviation*2)
				}
			break
			case 482: case 516: case 523: case 540:
				layer.fill(160-this.crit*160,40+this.crit*200,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(160-this.crit*160,40+this.crit*120,160+this.crit*80,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*160,40,80+this.crit*160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade*0.2)
				layer.stroke(250,this.fade*0.5)
				//layer.strokeWeight(1)
				layer.strokeWeight(0.5)
				/*layer.ellipse(0,0,5,24)
				layer.ellipse(0,0,3,22)
				layer.ellipse(0,0,1,20)*/
				layer.ellipse(0,0,5,22)
				layer.ellipse(0,0,3,20)
				layer.ellipse(0,0,1,18)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,160,120+this.crit*120,this.fade)
					layer.ellipse(0,0,(150-this.fade*150))
					layer.fill(240-this.crit*200,100,120+this.crit*120,this.fade)
					layer.ellipse(0,0,(100-this.fade*100))
					layer.fill(240-this.crit*200,40,120+this.crit*120,this.fade)
					layer.ellipse(0,0,(50-this.fade*50))
				}
			break
			case 483:
				layer.scale(this.scale)
				layer.stroke(255-this.crit*150,100+this.crit*150,100+this.crit*150,this.fade)
				layer.strokeWeight(2)
				layer.noFill()
				layer.ellipse(0,0,80)
				for(let a=0,la=this.shocks.length;a<la;a++){
					layer.stroke(255-this.crit*150,100+this.crit*150,100+this.crit*150,this.fade*this.shocks[a][2])
					layer.line(
						lsin(this.shocks[a][0])*32,
						lcos(this.shocks[a][0])*32,
						lsin(this.shocks[a][1])*16,
						lcos(this.shocks[a][1])*16
					)
				}
			break
			case 484:
				layer.rotate(-this.direction)
				layer.fill(100-this.crit*100,100+this.crit*100,100+this.crit*100,this.fade*2-1)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(125-this.crit*100,125+this.crit*100,125+this.crit*100,this.fade*2-1)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(150-this.crit*100,150+this.crit*100,150+this.crit*100,this.fade*2-1)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade*2-1)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade*2-1)
				layer.quad(0,0,-0.5,-1.5,0,-3,0.5,-1.5)
				layer.quad(0,0,-0.5,1.5,0,3,0.5,1.5)
				layer.fill(100-this.crit*100,100+this.crit*100,100+this.crit*100,this.fade*2-1)
				layer.quad(0,0,-1.5,-0.5,-3,0,-1.5,0.5)
				layer.quad(0,0,1.5,-0.5,3,0,1.5,0.5)
			break
			case 485: case 542:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				//regPoly(layer,0,0,16,5,5,0)
				layer.ellipse(0,0,12)
				//layer.rotate(this.position.x*3)
				layer.rotate(this.position.x*2)
				layer.fill(225-this.crit*175,75+this.crit*175,75+this.crit*175,this.fade)
				layer.ellipse(0,-2.4,2,1)
				layer.ellipse(-1.5,-3.6,2,1)
				layer.ellipse(1.5,-3.6,2,1)
			break
			case 489: case 535:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.ellipse(0,0,8)
				layer.stroke(255,this.fade*0.5)
				layer.strokeWeight(1)
				layer.arc(0,0,6,6,-75,-15)
				if(!this.active&&this.fade<1){
					layer.noStroke()
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,300-this.fade*300)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,200-this.fade*200)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
				}
			break
			case 490:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x)
				layer.fill(250,this.fade)
				layer.rect(0,0,6,9,1.5)
				layer.fill(125-this.crit*125,125+this.crit*100,125+this.crit*100,this.fade)
				layer.rect(0,0,4,2,0.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,405-this.fade*405)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
				}
			break
			case 492:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.fill(100,250,100,this.fade)
				layer.ellipse(0,0,1.5)
			break
			case 493:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.75)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,3.5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,5.25)
				layer.rotate(this.position.x*2)
				layer.fill(250,this.fade)
				layer.ellipse(-2,0,4,5)
				layer.ellipse(2,0,4,5)
				layer.rect(0,0,4,5)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.rect(-1.5,0,1,5)
				layer.rect(1.5,0,1,5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(216-this.fade*216)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(144-this.fade*144)*(this.fail?0.5:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(72-this.fade*72)*(this.fail?0.5:1))
				}
			break
			case 494:
				let fade494=2*this.fade-1
				layer.rotate(atan2(this.velocity.x,-this.velocity.y)-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,fade494)
				layer.rect(0,6,1,12)
				layer.fill(240-this.crit*200,160,40+this.crit*200,fade494)
				layer.rect(0,4.5,1,9)
				layer.fill(240-this.crit*200,80,40+this.crit*200,fade494)
				layer.rect(0,3,1,6)
				layer.fill(120,120+this.crit*200,120+this.crit*200,fade494)
				layer.ellipse(0,0,6,20)
				layer.fill(100,100+this.crit*200,100+this.crit*200,fade494)
				layer.ellipse(0,0,4,16)
				layer.fill(225,125,25,fade494)
				layer.ellipse(0,0,4)
				/*if(!this.active&&this.fade<1&&6*this.fade-5>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,195-(6*this.fade-5)*195)
					layer.fill(240-this.crit*200,160,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,130-(6*this.fade-5)*130)
					layer.fill(240-this.crit*200,80,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,65-(6*this.fade-5)*65)
				}*/
				if(!this.active&&this.fade<1&&fade494>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,fade494)
					layer.ellipse(0,0,270-fade494*270)
					layer.fill(240-this.crit*200,160,40+this.crit*200,fade494)
					layer.ellipse(0,0,180-fade494*180)
					layer.fill(240-this.crit*200,80,40+this.crit*200,fade494)
					layer.ellipse(0,0,90-fade494*90)
				}
			break
			case 495:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x)
				layer.fill(250,this.fade)
				layer.rect(0,0,6,9,1.5)
				layer.fill(125-this.crit*125,125+this.crit*100,125+this.crit*100,this.fade)
				layer.rotate(15)
				for(let a=0,la=5;a<la;a++){
					layer.rect(-2.5,0,5,1)
					layer.rotate(360/la)
				}
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,405-this.fade*405)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
				}
			break
			case 496:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*6-5)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*6-5)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*6-5)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x)
				if(!this.active&&this.fade<1){
					layer.fill(75-this.crit*75,175+this.crit*75,25+this.crit*200,this.fade*0.5)
					layer.ellipse(0,0,360*(1-this.fade*this.fade*this.fade))
				}
				layer.fill(250,this.fade)
				layer.rect(0,0,6,6,1.5)
				layer.fill(75-this.crit*75,175+this.crit*75,25+this.crit*200,this.fade*6-5)
				layer.rect(0,0,4,2,0.5)
			break
			case 498: case 510: case 567:
				let fade498=2*this.fade-1
				layer.rotate(-this.direction)
				layer.fill(220-this.crit*200,220+this.crit*50,220+this.crit*50,fade498)
				layer.rect(0,0,16,6,2)
				layer.rect(-6,-4,1,2)
				layer.rect(6,-4,1,2)
				layer.ellipse(-6+2*lsin(this.time*9),-5,4*lsin(this.time*9),1.5)
				layer.ellipse(-6-2*lsin(this.time*9),-5,4*lsin(this.time*9),1.5)
				layer.ellipse(6+2*lsin(this.time*9),-5,4*lsin(this.time*9),1.5)
				layer.ellipse(6-2*lsin(this.time*9),-5,4*lsin(this.time*9),1.5)
				layer.fill(200,200+this.crit*50,200+this.crit*50,fade498)
				layer.rect(0,0,14,4,2)
				if(this.type==498){
					layer.fill(225,125,25,fade498)
				}else if(this.type==510){
					layer.fill(25,125,225,fade498)
				}else{
					layer.fill(225,125,225,fade498)
				}
				layer.rect(0,0,12*this.time/this.base.time,2,1)
				/*if(!this.active&&this.fade<1&&6*this.fade-5>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,195-(6*this.fade-5)*195)
					layer.fill(240-this.crit*200,160,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,130-(6*this.fade-5)*130)
					layer.fill(240-this.crit*200,80,40+this.crit*200,(6*this.fade-5))
					layer.ellipse(0,0,65-(6*this.fade-5)*65)
				}*/
				if(!this.active&&this.fade<1&&fade498>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,fade498)
					layer.ellipse(0,0,(270-fade498*270)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,fade498)
					layer.ellipse(0,0,(180-fade498*180)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,fade498)
					layer.ellipse(0,0,(90-fade498*90)*(this.fail?0.25:1))
				}
			break
			case 499:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.rotate(this.position.x*3)
				layer.beginShape()
				for(let a=0,la=9;a<la;a++){
					layer.vertex(lsin(a/la*360)*this.width*0.5,lcos(a/la*360)*this.height*0.5)
					layer.vertex(lsin((a+1.25)/la*360)*this.width*0.75,lcos((a+1.25)/la*360)*this.height*0.75)
				}
				layer.endShape()
				layer.fill(225-this.crit*175,75+this.crit*175,75+this.crit*175,this.fade)
				layer.ellipse(0,0,this.width*0.8,this.height*0.8)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,this.width*0.7,this.height*0.7)
			break
			case 500: case 536:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.rotate(this.position.x)
				layer.fill(250,this.fade)
				layer.rect(0,0,6,9,1.5)
				layer.fill(125-this.crit*125,125+this.crit*100,125+this.crit*100,this.fade)
				layer.rotate(15)
				for(let a=0,la=5;a<la;a++){
					layer.triangle(0,-5,-0.5,-3,0.5,-3)
					layer.rotate(360/la)
				}
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,405-this.fade*405)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,270-this.fade*270)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,135-this.fade*135)
				}
			break
			case 501:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,13)
				layer.fill(250-this.crit*200,200,this.crit*250,this.fade)
				layer.quad(0,-5,-5,0,0,5,5,0)
				layer.fill(0,this.fade)
				layer.rect(0,2,1,1)
				layer.rect(0,-1,1,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,80+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,200,60+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 502:
				layer.stroke(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
				layer.strokeWeight(1)
	            layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade*0.1)
				layer.ellipse(0,0,6)
				layer.noStroke()
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 503:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3)
				layer.ellipse(-1.5,0,1)
			break
			case 504:
				layer.stroke(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade)
				layer.strokeWeight(1)
	            layer.fill(255-this.crit*200,150+this.crit*100,150+this.crit*100,this.fade*0.1)
				layer.ellipse(0,0,6)
				layer.noStroke()
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,3)
			break
			case 505: case 507:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.triangle(-0.5,2,0.5,2,0,7.5)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.triangle(-0.5,2,0.5,2,0,6.5)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.triangle(-0.5,2,0.5,2,0,5.5)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4,12)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,50-this.fade*50)
				}
			break
			case 506:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,4,12)
				layer.fill(40,0,80,this.fade)
				layer.rect(0,0,4,1)
				layer.rect(0,-2,4,1)
				layer.rect(0,2,4,1)
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,6+(this.timer-40)*4)
				}
				if(this.timer>50&&this.timer<55){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-50)/5))
					layer.ellipse(0,0,6+(this.timer-50)*4)
				}
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,150-this.fade*150)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,100-this.fade*100)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,50-this.fade*50)
				}
			break
			case 508: case 526:
				layer.rotate(-this.direction)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 512: case 569:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(200-this.crit*180,200,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(160-this.crit*160,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,8)
				layer.fill(250-this.crit*200,this.crit*200,this.crit*200,this.fade)
				layer.quad(0,0,-0.5,-1.5,0,-3,0.5,-1.5)
				layer.quad(0,0,-0.5,1.5,0,3,0.5,1.5)
				layer.fill(250-this.crit*200,250,this.crit*200,this.fade)
				layer.quad(0,0,-1.5,-0.5,-3,0,-1.5,0.5)
				layer.quad(0,0,1.5,-0.5,3,0,1.5,0.5)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,200,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(252-this.fade*252)*(this.fail?0.5:1))
					layer.fill(200-this.crit*180,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(168-this.fade*168)*(this.fail?0.5:1))
					layer.fill(160-this.crit*160,120,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(84-this.fade*84)*(this.fail?0.5:1))
				}
			break
			case 513:
				//let swivel=lsin(this.timer*12)
				/*layer.strokeWeight(2)
				layer.line(0,0,4,6)
				layer.stroke(200-this.crit*200,this.crit*200,50+this.crit*200,this.fade*0.8)
				layer.line(-4*swivel,18,4*swivel,6)
				layer.stroke(200-this.crit*200,this.crit*200,50+this.crit*200,this.fade*0.6)
				layer.line(-4*swivel,18,4*swivel,30)
				layer.stroke(200-this.crit*200,this.crit*200,50+this.crit*200,this.fade*0.4)
				layer.line(-4*swivel,42,4*swivel,30)
				layer.stroke(200-this.crit*200,this.crit*200,50+this.crit*200,this.fade*0.2)
				layer.line(-4*swivel,42,0,48)
				layer.noStroke()*/
				layer.fill(200-this.crit*200,this.crit*200,50+this.crit*200,this.fade*0.2)
				layer.triangle(-4.5,0,4.5,0,0,45)
				layer.fill(200-this.crit*200,this.crit*200,50+this.crit*200,this.fade*0.4)
 				layer.triangle(-3,0,3,0,0,30)
				layer.fill(200-this.crit*200,this.crit*200,50+this.crit*200,this.fade*0.6)
 				layer.triangle(-1.5,0,1.5,0,0,15)
				layer.fill(225-this.crit*200,25+this.crit*200,75+this.crit*200,this.fade*0.2)
				for(let a=0,la=4;a<la;a++){
					regStar(layer,0,0,7,12-a,12-a,7.2-a*0.6,7.2-a*0.6,this.timer*3)
				}
				layer.fill(255,this.fade*0.2)
				for(let a=0,la=8;a<la;a++){
					regStar(layer,0,0,7,8-a,8-a,4.8-a*0.6,4.8-a*0.6,this.timer*3)
				}
			break
			case 514:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,4,3,3,10,10,this.direction+this.position.x)
				layer.fill(225-this.crit*200,25+this.crit*200,75+this.crit*200,this.fade)
				layer.ellipse(0,0,4)
			break
			case 515:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1.2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2.4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3.6)
				layer.fill(250,this.fade)
				regTriangle(layer,0,0,8,8,this.position.x+this.timer)
				layer.fill(225-this.crit*200,25+this.crit*200,75+this.crit*200,this.fade)
				layer.ellipse(0,0,3.2)
			break
			case 517:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1.25,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1.25,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,25,4)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,3.5)
				layer.ellipse(-1.75,0,1.75)
			break
			case 519:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,10)
				regStar(layer,0,0,5,3,3,10,10,this.direction+this.position.x)
				layer.fill(0,this.crit*250,this.crit*250,this.fade)
				for(let a=0,la=5;a<la;a++){
					layer.rotate(360/la)
					layer.ellipse(0,-3,2)
				}
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,200,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(225-this.fade*225)*(this.fail?0.5:1))
					layer.fill(200-this.crit*180,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(150-this.fade*150)*(this.fail?0.5:1))
					layer.fill(160-this.crit*160,120,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(75-this.fade*75)*(this.fail?0.5:1))
				}
			break
			case 521:
				layer.rotate(-this.direction)
				layer.fill(40-this.crit*40,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(80-this.crit*80,200,80+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(120-this.crit*120,160,120+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(200,this.fade*0.5)
				regPoly(layer,0,0,16,5,5,0)
				//layer.fill(60-this.crit*60,180+this.crit*60,this.crit*240,this.fade*this.time/this.base.time)
				layer.fill(60-this.crit*60,240+this.crit*30,120+this.crit*120,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,6*(0.8+0.2*lsin(this.time*12)))
				//layer.fill(120-this.crit*120,240+this.crit*30,this.crit*240,this.fade*this.time/this.base.time)
				layer.fill(120-this.crit*120,240+this.crit*30,240+this.crit*30,this.fade*this.time/this.base.time)
				layer.ellipse(0,0,3*(0.8+0.2*lsin(this.time*12)))
				if(!this.active&&this.fade<1){
					layer.fill(120-this.crit*120,240,120+this.crit*200,this.fade)
					layer.ellipse(0,0,165-this.fade*165)
					layer.fill(80-this.crit*80,240,80+this.crit*200,this.fade)
					layer.ellipse(0,0,110-this.fade*110)
					layer.fill(40-this.crit*40,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,55-this.fade*55)
				}
			break
			case 525:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,13)
				layer.fill(200-this.crit*200,150,this.crit*250,this.fade)
				layer.quad(0,-5,-5,0,0,5,5,0)
				layer.fill(250-this.crit*200,200,this.crit*250,this.fade)
				layer.quad(0,-4,-4,0,0,4,4,0)
				layer.fill(0,this.fade)
				layer.rect(0,2,1,1)
				layer.rect(0,-1,1,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,80+this.crit*200,this.fade)
					layer.ellipse(0,0,360-this.fade*360)
					layer.fill(240-this.crit*200,200,60+this.crit*200,this.fade)
					layer.ellipse(0,0,240-this.fade*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,120-this.fade*120)
				}
			break
			case 528:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*5)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*5)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*5)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade*5)
				layer.ellipse(0,0,6,20)
				layer.stroke(200,this.fade*5)
				layer.strokeWeight(0.5)
				layer.noFill()
				layer.ellipse(0,0,5)
				layer.ellipse(0,0,2.5)
				layer.noStroke()
				if(!this.active&&this.fade<0.3){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*10/3)
					layer.ellipse(0,0,240-(this.fade*10/3)*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*10/3)
					layer.ellipse(0,0,160-(this.fade*10/3)*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*10/3)
					layer.ellipse(0,0,80-(this.fade*10/3)*80)
				}
				if(!this.active&&this.fade>=0.7&&this.fade<1){
					if(this.explodeHalt.trigger){
						layer.rotate(-this.direction)
						layer.translate(this.explodeHalt.x-this.position.x,this.explodeHalt.y-this.position.y)
					}
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*10/3-7/3)
					layer.ellipse(0,0,240-(this.fade*10/3-7/3)*240)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*10/3-7/3)
					layer.ellipse(0,0,160-(this.fade*10/3-7/3)*160)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*10/3-7/3)
					layer.ellipse(0,0,80-(this.fade*10/3-7/3)*80)
				}
			break
			case 530: case 543:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade*5)
				layer.ellipse(0,0,5,16)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,195-this.fade*195)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,130-this.fade*130)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,65-this.fade*65)
				}
			break
			case 531: case 544:
				if(!this.active){
					let key=5+5*lsin(this.timer*30)
					let fade=min(0.2,this.fade)
					//layer.fill(240-this.crit*200,240,40+this.crit*200,min(0.25,this.fade))
					layer.fill(240-this.crit*200,240,40+this.crit*200,fade)
					layer.ellipse(0,0,3*key)
					//layer.fill(240-this.crit*200,160,40+this.crit*200,min(0.25,this.fade))
					layer.fill(240-this.crit*200,160,40+this.crit*200,fade)
					layer.ellipse(0,0,2*key)
					//layer.fill(240-this.crit*200,80,40+this.crit*200,min(0.25,this.fade))
					layer.fill(240-this.crit*200,80,40+this.crit*200,fade)
					layer.ellipse(0,0,key)
				}
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*5)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*5)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*5)
				layer.rect(0,2,1,4)
				//layer.fill(this.active?120:160,this.active?120+this.crit*200:100+this.crit*160,this.active?120+this.crit*200:100+this.crit*160,this.fade*5)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade*5)
				layer.ellipse(0,0,5,16)
				//layer.stroke(this.active?200:250,this.active?200:50,this.active?200:50,this.fade*5)
				layer.stroke(200,200,200,this.fade*5)
				layer.strokeWeight(0.5)
				layer.noFill()
				layer.ellipse(0,0,4)
				layer.ellipse(0,0,2)
				layer.noStroke()
				if(!this.active&&this.fade<0.3){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*10/3)
					layer.ellipse(0,0,195-(this.fade*10/3)*195)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*10/3)
					layer.ellipse(0,0,130-(this.fade*10/3)*130)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*10/3)
					layer.ellipse(0,0,65-(this.fade*10/3)*65)
				}
				if(!this.active&&this.fade>=0.7&&this.fade<1){
					if(this.explodeHalt.trigger){
						layer.rotate(-this.direction)
						layer.translate(this.explodeHalt.x-this.position.x,this.explodeHalt.y-this.position.y)
					}
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade*10/3-7/3)
					layer.ellipse(0,0,195-(this.fade*10/3-7/3)*195)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade*10/3-7/3)
					layer.ellipse(0,0,130-(this.fade*10/3-7/3)*130)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade*10/3-7/3)
					layer.ellipse(0,0,65-(this.fade*10/3-7/3)*65)
				}
			break
			case 532: case 545:
				layer.fill(240-this.crit*200,240,240,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(200-this.crit*160,200,200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(160-this.crit*120,160,160,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,this.fade*0.5)
				layer.ellipse(0,0,5,16)
				layer.ellipse(0,0,4,12)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,3,8)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,160+this.crit*200,this.fade)
					layer.ellipse(0,0,195-this.fade*195)
					layer.fill(240-this.crit*200,160,140+this.crit*200,this.fade)
					layer.ellipse(0,0,130-this.fade*130)
					layer.fill(240-this.crit*200,80,120+this.crit*200,this.fade)
					layer.ellipse(0,0,65-this.fade*65)
				}
			break
			case 533: case 546:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,5,16)
				layer.fill(240,40,40,this.fade)
				layer.ellipse(0,0,2.5,8)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,120,this.crit*200,this.fade)
					layer.ellipse(0,0,195-this.fade*240)
					layer.fill(240-this.crit*200,80,this.crit*200,this.fade)
					layer.ellipse(0,0,130-this.fade*160)
					layer.fill(240-this.crit*200,40,this.crit*200,this.fade)
					layer.ellipse(0,0,65-this.fade*80)
				}
			break
			case 538:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				if(this.timer>30&&this.timer<35){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-30)/5))
					layer.ellipse(0,0,6+(this.timer-30)*4)
				}
				if(this.timer>40&&this.timer<45){
					layer.fill(225-this.crit*175,75+this.crit*150,100+this.crit*150,this.fade*(1-(this.timer-40)/5))
					layer.ellipse(0,0,6+(this.timer-40)*4)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,2,2,8,8,this.direction+this.position.x)
				layer.fill(...[[225-this.crit*175,75+this.crit*150,100+this.crit*150],[200,200,200]][this.timer>35||this.timer>=30&&this.timer<33?0:1],this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(192-this.fade*192)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(128-this.fade*128)*(this.fail?0.25:1))
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,(64-this.fade*64)*(this.fail?0.25:1))
				}
			break
			case 548:
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(120,120+this.crit*200,120+this.crit*200,this.fade)
				layer.ellipse(0,0,6,20)
				layer.ellipse(0,0,8)
				layer.stroke(255,this.fade*0.5)
				layer.strokeWeight(1)
				layer.arc(0,0,6,6,-75,-15)
				if(!this.active&&this.fade<1){
					layer.noStroke()
					layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
					layer.ellipse(0,0,276-this.fade*276)
					layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
					layer.ellipse(0,0,184-this.fade*184)
					layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
					layer.ellipse(0,0,92-this.fade*92)
				}
			break
			case 550:
				layer.stroke(240-this.crit*240,40+this.crit*160,40+this.crit*160,this.fade*0.5)
				layer.strokeWeight(2)
				layer.line(0,0,0,-this.extent)
			break
			case 551:
				/*layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.strokeWeight(0.9)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)*/
				layer.stroke(250,this.fade)
				//layer.strokeWeight(0.7)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
			break
			case 552:
				/*layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.strokeWeight(0.9)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)*/
				//layer.stroke(250-this.crit*200,250,100+this.crit*200,this.fade)
				layer.stroke(250-this.crit*200,250,200+this.crit*200,this.fade)
				//layer.strokeWeight(0.7)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
			break
			case 553:
				/*layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.strokeWeight(0.9)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)*/
				layer.stroke(200-this.crit*200,250,250,this.fade)
				//layer.strokeWeight(0.7)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
			break
			case 554:
				/*layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.strokeWeight(0.9)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)*/
				//layer.stroke(250-this.crit*200,100+this.crit*200,100+this.crit*200,this.fade)
				layer.stroke(250-this.crit*200,200+this.crit*200,200+this.crit*200,this.fade)
				//layer.strokeWeight(0.7)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
			break
			case 555:
				/*layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.strokeWeight(0.9)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)*/
				layer.stroke(250-this.crit*200,150+this.crit*200,50+this.crit*200,this.fade)
				//layer.strokeWeight(0.7)
				layer.strokeWeight(1)
				layer.line(0,8,0,-this.extent)
			break
			case 556:
				/*layer.stroke(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.strokeWeight(0.7)
				layer.line(0,8,0,-this.extent)
				layer.stroke(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.strokeWeight(0.6)
				layer.line(0,8,0,-this.extent)*/
				layer.stroke(250,this.fade)
				//layer.strokeWeight(0.5)
				layer.strokeWeight(0.8)
				layer.line(0,8,0,-this.extent)
			break
			case 557:
				layer.fill(40,240,40+this.crit*200,this.fade)
				layer.rect(0,4,1,8)
				layer.fill(40,160,40+this.crit*200,this.fade)
				layer.rect(0,3,1,6)
				layer.fill(40,80,40+this.crit*200,this.fade)
				layer.rect(0,2,1,4)
				layer.fill(250,150,150,this.fade)
				layer.stroke(255,this.fade)
				layer.strokeWeight(1)
				layer.quad(-2,0,0,-2,2,0,0,2)
			break
			case 558:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,7)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 559:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,7)
				layer.fill(200,250,250,this.fade)
				layer.ellipse(0,0,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 560:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,7)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.ellipse(0,0,1.5,7)
				layer.ellipse(0,0,7,1.5)
			break
			case 561:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,7)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
				layer.rect(0,0,1,7)
				layer.rect(0,0,7,1)
			break
			case 562:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(150,250,150,this.fade)
				layer.ellipse(0,0,7)
				layer.fill(250,150,150,this.fade)
				layer.ellipse(0,0,6)
				layer.fill(250,this.fade)
				layer.ellipse(0,0,5)
			break
			case 563:
				layer.rotate(-this.direction)
				layer.fill(240-this.crit*200,240,40+this.crit*200,this.fade)
				layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,1)
				layer.fill(240-this.crit*200,160,40+this.crit*200,this.fade)
				layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,2)
				layer.fill(240-this.crit*200,80,40+this.crit*200,this.fade)
				layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,3)
				layer.fill(150,250,150,this.fade)
				layer.quad(-4,0,0,-4,4,0,0,4)
				layer.fill(250,this.fade)
				layer.quad(-3,0,0,-3,3,0,0,3)
			break
			case 564:
				layer.stroke(240-this.crit*240,240,240,this.fade*0.25)
				layer.strokeWeight(3)
				//if(this.timer*20>=this.extent){
				if(this.timer*8>=this.extent){
					layer.point(0,-this.extent*0.5)
				}else{
					layer.line(0,-10*this.timer,0,-this.extent-2*this.timer)
				}
				layer.stroke(200-this.crit*200,200,200,this.fade*0.25)
				layer.strokeWeight(2)
				//if(this.timer*20>=this.extent){
				if(this.timer*8>=this.extent){
					layer.point(0,-this.extent*0.5)
				}else{
					layer.line(0,-10*this.timer,0,-this.extent-2*this.timer)
				}
				layer.stroke(250,250,200,this.fade*0.25)
				layer.strokeWeight(1)
				//if(this.timer*20>=this.extent){
				if(this.timer*8>=this.extent){
					layer.point(0,-this.extent*0.5)
				}else{
					layer.line(0,-10*this.timer,0,-this.extent-2*this.timer)
				}
			break
			case 568:
				layer.rotate(-this.direction)
				if(this.stopAnim>0){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(this.past[0][0]-this.position.x,this.past[0][1]-this.position.y,2)
					layer.fill(240-this.crit*200,80,160+this.crit*200,this.fade)
					layer.ellipse(this.past[4][0]-this.position.x,this.past[4][1]-this.position.y,4)
					layer.fill(240-this.crit*200,120,200+this.crit*200,this.fade)
					layer.ellipse(this.past[8][0]-this.position.x,this.past[8][1]-this.position.y,6)
				}
				layer.fill(250,this.fade)
				layer.ellipse(0,0,6)
				regStar(layer,0,0,3,1.5,1.5,6,6,this.direction+this.position.x)
				layer.fill(250-this.crit*250,125+this.crit*125,150+this.crit*100,this.fade)
				layer.ellipse(0,0,3)
				if(!this.active&&this.fade<1){
					layer.fill(240-this.crit*200,40,120+this.crit*200,this.fade)
					layer.ellipse(0,0,216-this.fade*216)
					layer.fill(240-this.crit*200,100,180+this.crit*200,this.fade)
					layer.ellipse(0,0,144-this.fade*144)
					layer.fill(240-this.crit*200,160,240+this.crit*200,this.fade)
					layer.ellipse(0,0,72-this.fade*72)
				}
			break

			//mark
        }
        layer.pop()
    }
	displayOver(layer){
		layer.push()
		layer.translate(this.position.x,this.position.y)
		switch(this.type){
			case 48:
				if(!this.active&&this.fade<1){
					//layer.fill(100,this.fade*3)
					layer.fill(120,this.fade*3)
					layer.ellipse(0,0,600*(1-this.fade*this.fade*this.fade))
				}
			break
			case 484:
				if(!this.active&&this.fade<1){
					//layer.fill(100,this.fade*3)
					layer.fill(120,this.fade*3)
					layer.ellipse(0,0,300*(1-this.fade*this.fade*this.fade))
				}
			break
		}
		layer.pop()
	}
	onTeam(target){
		return (this.id<=0?this.id:game.traitor&&this.id-1==game.traitorKey?0:game.pvp?this.id:1)==
            (target.id<=0?target.id:game.traitor&&target.id-1==game.traitorKey&&!target.fort?0:game.pvp?target.id:1)||
			this.id==target.id&&this.index!=target.index
	}
	getSubWeapon(){
		return this.subWeapon
	}
	distExplosion(target,type){
		if(target==this.direct){
			return 0
		}
		switch(type){
			case 0:
				return min(dist(
					this.position.x,this.position.y,
					constrain(this.position.x,target.position.x-target.width/2-this.width/2,target.position.x+target.width/2+this.width/2),
					constrain(this.position.y,target.position.y-target.height/2-this.height/2,target.position.y+target.height/2+this.height/2)
				),dist(
					this.position.x,this.position.y,
					constrain(this.position.x,target.previous.position.x*2-target.position.x-target.width/2-this.width/2,target.previous.position.x*2-target.position.x+target.width/2+this.width/2),
					constrain(this.position.y,target.previous.position.y*2-target.position.y-target.height/2-this.height/2,target.previous.position.y*2-target.position.y+target.height/2+this.height/2)
					//constrain(this.position.x,target.previous.position.x*3-target.position.x*2-target.width/2-this.width/2,target.previous.position.x*3-target.position.x*2+target.width/2+this.width/2),
					//constrain(this.position.y,target.previous.position.y*3-target.position.y*2-target.height/2-this.height/2,target.previous.position.y*3-target.position.y*2+target.height/2+this.height/2)
				))
			case 1:
				return min(dist(
					this.position.x,this.position.y,
					constrain(this.position.x,target.position.x-target.width/2-this.width/2,target.position.x+target.width/2+this.width/2),
					constrain(this.position.y,target.position.y-target.height/2-this.height/2,target.position.y+target.height/2+this.height/2)
				),dist(
					this.position.x,this.position.y,
					constrain(this.position.x,target.previous.position.x*3-target.position.x*2-target.width/2-this.width/2,target.previous.position.x*3-target.position.x*2+target.width/2+this.width/2),
					constrain(this.position.y,target.previous.position.y*3-target.position.y*2-target.height/2-this.height/2,target.previous.position.y*3-target.position.y*2+target.height/2+this.height/2)
				),dist(
					this.position.x,this.position.y,
					constrain(this.position.x,target.previous.position.x*6-target.position.x*5-target.width/2-this.width/2,target.previous.position.x*6-target.position.x*5+target.width/2+this.width/2),
					constrain(this.position.y,target.previous.position.y*6-target.position.y*5-target.height/2-this.height/2,target.previous.position.y*6-target.position.y*5+target.height/2+this.height/2)
				))
			case 2:
				return dist(
					this.position.x,this.position.y,
					constrain(this.position.x,target.position.x-target.width/2-this.width/2,target.position.x+target.width/2+this.width/2),
					constrain(this.position.y,target.position.y-target.height/2-this.height/2,target.position.y+target.height/2+this.height/2)
				)
		}
	}
	validExplodeTarget(target){
		let valid=(this.id<=0?this.id:game.traitor&&this.id-1==game.traitorKey?0:game.pvp?this.id:1)!=
            (target.id<=0?target.id:game.traitor&&target.id-1==game.traitorKey&&!target.fort?0:game.pvp?target.id:1)||
			game.pvp&&this.id==target.id&&!target.fort&&!rules.teamMode||
			target.index==this.index&&!(duel.trigger&&rules.teamMode&&game.noPlayer)
		/*if(!valid){
			return false
		}
		return true*/
		return valid
	}
	explodeCalc(target){
		let linear=[this.previous.position,target.position]
		for(let a=0,la=entities.walls.length;a<la;a++){
			for(let b=0,lb=entities.walls[a].length;b<lb;b++){
				if(entities.walls[a][b].standard){
					for(let c=0,lc=entities.walls[a][b].boundary.length;c<lc;c++){
						for(let d=0,ld=entities.walls[a][b].boundary[c].length;d<ld;d++){
							if(intersect(entities.walls[a][b].boundary[c][d][0],entities.walls[a][b].boundary[c][d][1],linear[0],linear[1])){
								//return 0.25
								return 0.5
							}
						}
					}
				}
			}
		}
		return 1
	}
	validExplodeRadius(dist,radius,target){
		if(dist>=radius){
			//return false
			return 0
		}
		//return dist<radius*this.explodeCalc(target)
		//let ec=this.explodeCalc(target)
		return radius*this.explodeCalc(target)
	}
	explode(){
		this.exploded=true
		let radius=60
		let totalHeal
		let falloff
		switch(this.type){
			case 2: case 26: case 31: case 32: case 41: case 48: case 80: case 266: case 307:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*(entities.players[b].index==this.index?0.5:1)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 3:
				radius=240
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 16:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					//if(entities.players[b].explodable()&&c<ver&&(this.validExplodeTarget(entities.players[b])||game.classWeapon&&this.id==entities.players[b].id&&this.id>0)){
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(30*(1.5-c/ver),dir,1,1)
					}
				}
			break
			case 21: case 53:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						for(let d=0,ld=entities.players.length;d<ld;d++){
							if(entities.players[d].index==this.index){
								entities.players[d].life=min(entities.players[d].life+this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit),entities.players[d].base.life)
							}
						}
					}
				}
			break
			case 22: case 58:
				radius=240
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 27:
				radius=240
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])&&!(this.id==-1&&entities.players[b].id>0)){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(20*(1.5-c/ver),dir,1,1)
					}
				}
			break
			case 30: case 166: case 211: case 228: case 290: case 311: case 312: case 344: case 450: case 457:
			case 474: case 518:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 45: case 54:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
				for(let b=0,lb=10;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,random(0,360),this.id,this.base.damage/6,10,this.crit,this.index))
				}
			break
			case 47: case 78:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						entities.players[b].stunTime=max(entities.players[b].stunTime,30)
					}
				}
			break
			case 55:
				radius=180
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(25*(1.5-c/ver),dir,1,1)
					}
				}
			break
			case 56:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						entities.players[b].velocity.y-=this.speed*abs(lsin(this.direction)*3)
					}
				}
			break
			case 60: case 324:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.id==-1&&entities.players[b].id>0&&game.level!=19?(this.timer<5?0.1:0.5):1)*(entities.players[b].fort?0.5:1))
						entities.players[b].generalizedTake(this)
					}
				}
				for(let b=0,lb=5;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,random(0,360),this.id,this.base.damage/(this.timer<5?10:5)*2,10,this.crit,this.index))
				}
			break
			case 64:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						if(!entities.players[b].fort){
							entities.players[b].confuseTime=max(entities.players[b].confuseTime,240)
						}
					}
				}
			break
			case 65:
				radius=200
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])&&!(this.id==-1&&entities.players[b].id>0)&&!entities.players[b].construct){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(20*(1.5-c/ver),dir,1,1)
					}
				}
			break
			case 66:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.4*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
				let turn=floor(random(0,72))
				for(let b=0,lb=5;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,5,this.direction+b*72+turn,this.id,this.base.damage/5*constrain(1.2-this.timer/this.base.time*4,0.2,1),120,this.crit,this.index))
				}
				for(let b=0,lb=5;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,5,this.direction+b*72+turn+36,this.id,this.base.damage/5*constrain(1.2-this.timer/this.base.time*4,0.2,1),120,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].velocity.x*=1.5
					entities.projectiles[entities.projectiles.length-1].velocity.y*=1.5
				}
			break
			case 73:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.id==-1&&entities.players[b].id>0?(this.timer<5?0.1:0.5):1))
						entities.players[b].generalizedTake(this)
						entities.players[b].dizzyTime=max(entities.players[b].dizzyTime,entities.players[b].id>0?90:180)
					}
				}
			break
			case 75:
				this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,34,random(0,360),this.id,this.base.damage,180,this.crit,this.index))
			break
			case 83:
				radius=200
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 86: case 229: case 262: case 505: case 507:
				radius=90
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 88: case 284:
				radius=200
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 97:
				let turn97=floor(random(0,90))
				for(let b=0,lb=4;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,5,this.direction+b*90+turn97,this.id,this.base.damage/5,180,this.crit,this.index))
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,34,this.direction+(b+0.5)*90+turn97,this.id,this.base.damage/10,180,this.crit,this.index))
				}
			break
			case 98:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 101:
				radius=180
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 104:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
				for(let b=0,lb=10;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,1,random(0,360),this.id,this.base.damage*0.5,random(1,60),this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].speed*=random(0.4,1)
				}
			break
			case 110:
				radius=75
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 113: case 235: case 264:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 121: case 200:
				for(let b=0,lb=4;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,1,random(0,360),this.id,this.base.damage/2,random(1,60),this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].speed*=random(0.4,1)
				}
			break
			case 146:
				let turn146=floor(random(0,90))
				for(let b=0,lb=4;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,5,this.direction+b*90+turn146,this.id,this.base.damage/2,240,this.crit,this.index))
				}
			break
			case 153:
				radius=180
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].weaponRules.explodable&&entities.players[b].playerData.name!='ReusableBuster'&&entities.players[b].life>0&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 156:
				radius=180
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 171:
				for(let b=0,lb=3;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,119,this.direction+b*120+60,this.id,this.base.damage/2,600,this.crit,this.index))
				}
			break
			case 178:
				this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,180,this.direction,this.id,this.base.damage,900,this.crit,this.index))
			break
			case 187:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						for(let d=0,ld=entities.players.length;d<ld;d++){
							if(entities.players[d].index==this.index){
								entities.players[d].critBuff=max(300,entities.players[d].critBuff)
							}
						}
					}
				}
			break
			case 205:
				let turn205=random(0,120)
				for(let b=0,lb=3;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,206,this.direction+turn205+b/lb*360,this.id,this.base.damage,300,this.crit,this.index))
				}
			break
			case 206: case 250:
				radius=140
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 213:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
					if((entities.players[b].id!=this.id&&game.pvp||entities.players[b].id==0&&this.id!=0||entities.players[b].id!=0&&this.id==0)&&entities.players[b].explodable()&&dist(entities.players[b].position.x,entities.players[b].position.y,this.position.x,this.position.y)<600){
				        this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y),this.id,this.base.damage/3*constrain(1.2-this.timer/this.base.time*4,0.2,1),300,this.crit,this.index))
                    }
				}
			break
			case 221:
				for(let a=0,la=entities.projectiles.length;a<la;a++){
					if(entities.projectiles[a].type==221&&entities.projectiles[a].projectileIndex!=this.projectileIndex&&dist(entities.projectiles[a].position.x,entities.projectiles[a].position.y,this.position.x,this.position.y)<1000&&entities.projectiles[a].id==this.id){
						let valid=true
						for(let b=0,lb=entities.walls.length;b<lb;b++){
							for(let c=0,lc=entities.walls[b].length;c<lc;c++){
								let d=entities.walls[b][c]
								if(d.standard){
									let dir=atan2(entities.projectiles[a].position.x-this.position.x,entities.projectiles[a].position.y-this.position.y)
									if(collideBoxBox(
										d,{
											position:{x:this.position.x+lsin(dir)*3,y:this.position.y+lcos(dir)*3},
											previous:{position:{x:entities.projectiles[a].position.x-lsin(dir)*3,y:entities.projectiles[a].position.y-lcos(dir)*3}},
											width:this.width,height:this.height
										}
									)>=0){
										valid=false
										b=lb
										c=lc
									}
								}
							}
						}
						if(valid){
							this.targets.push(entities.projectiles[a].position)
						}
					}
				}
			break
			case 279:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.4*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
				let turn279=floor(random(0,72))
				for(let b=0,lb=5;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,132,this.direction+b*72+turn279,this.id,this.base.damage/5*constrain(1.2-this.timer/this.base.time*4,0.2,1),120,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].velocity.x*=2
					entities.projectiles[entities.projectiles.length-1].velocity.y*=2
				}
				for(let b=0,lb=5;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,132,this.direction+b*72+turn279+36,this.id,this.base.damage/5*constrain(1.2-this.timer/this.base.time*4,0.2,1),120,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].velocity.x*=3
					entities.projectiles[entities.projectiles.length-1].velocity.y*=3
				}
			break
			case 280:
				radius=300
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 286:
				let turn286=floor(random(0,120))
				for(let b=0,lb=3;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,34,this.direction+b*120+turn286,this.id,this.base.damage/2,150,this.crit,this.index))
				}
			break
			case 293:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
				this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,250,0,this.id,this.base.damage,300,this.crit,this.index))
			break
			case 303:
				let turn303=floor(random(0,36))
				for(let b=0,lb=10;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,119,this.direction+b*36+turn303,this.id,this.base.damage/10,300,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].velocity.x*=3
					entities.projectiles[entities.projectiles.length-1].velocity.y*=3
				}
			break
			case 304:
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].id==this.id&&dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<30&&entities.projectiles[b].active&&entities.projectiles[b].id==this.id&&entities.projectiles[b].projectileIndex!=this.projectileIndex){
						entities.projectiles[b].active=false
						this.damage+=entities.projectiles[b].damage
					}
				}
			break
			case 308:
				radius=240
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])&&!(this.id==-1&&entities.players[b].id>0)){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(20*(1.5-c/ver),dir,1,1)
						entities.players[b].stunTime=max(entities.players[b].stunTime,60)
					}
				}
			break
			case 313:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.4*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
				let turn313=floor(random(0,72))
				for(let b=0,lb=5;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,209,this.direction+b*72+turn313,this.id,this.base.damage*constrain(1.2-this.timer/this.base.time*4,0.2,1),600,this.crit,this.index))
				}
			break
			case 329:
				radius=240
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 336:
				//radius=40
				radius=20
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						if(!entities.players[b].immune()){
							entities.players[b].chillTime=max(entities.players[b].chillTime,240*(1-c/ver)+60)
						}
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 349: case 372: case 417: case 435: case 438: case 448:
				//mark sticky
				//print(this.timer)
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						let jump=entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let pivot=jump?0.8:1
						//let launch=min(1,2-2*c/ver*pivot)*(jump?3:1)
						let launch=min(1,2-2*c/ver*pivot)*(jump?(entities.players[b].index==this.index?3:2):1)
						entities.players[b].takeDamage(this.damage*sqrt(min(1,1-c/ver))*pivot*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						//entities.players[b].velocity.y=min(0,entities.players[b].velocity.y)
						/*if(this.position.y>entities.players[b].position.y){
							entities.players[b].velocity.y=min(0,entities.players[b].velocity.y)
						}*/
						entities.players[b].knockbackSet(6*launch,dir,1,1)
						entities.players[b].knockbackSetForce(3*launch,dir,1,1)
						//entities.players[b].thrown=0
						entities.players[b].assort.stickyJump=true
						entities.players[b].juggle=true
						if(this.type==448&&c<105&&!entities.players[b].fort){
							entities.players[b].invisBuff=max(entities.players[b].invisBuff,120*(1.5-c/105))
						}
					}
				}
				/*for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let jump=entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump
						let pivot=jump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(jump?3:1)
						entities.players[b].takeDamage(this.damage*sqrt(min(1,1-c/ver))*pivot*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						entities.players[b].knockbackSet(6*launch,dir,1,1)
						entities.players[b].knockbackSetForce(3.6*launch,dir,1,1)
						//entities.players[b].knockbackSetForce(2*launch,dir,1,1)
						entities.players[b].thrown=0.1375
						entities.players[b].thrown=0.125
						entities.players[b].stuckTime=max(entities.players[b].stuckTime,15)
						if(this.type==448&&c<105&&!entities.players[b].fort){
							entities.players[b].invisBuff=max(entities.players[b].invisBuff,120*(1.5-c/105))
						}
					}
				}*/
				//radius=105+constrain(this.timer*0.125-15,0,15)
				//radius=110+constrain(this.timer*0.125-15,0,15)
				//radius=105+constrain(this.timer*0.125-15,0,15)+(this.stop?5:0)
				//falloff=min(1,0.5+max(0,(this.timer-150)/300)*0.5+max(0,(this.type==435?900:750)-dist(this.position.x,this.position.y,this.base.position.x,this.base.position.y))/300*0.5)
				//falloff=min(1,0.5+max(0,(this.timer-150)/300)*0.5+max(0,(this.type==435?900:750)-dist(this.position.x,this.position.y,this.base.position.x,this.base.position.y))/300*0.5)
				/*falloff=1
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*sqrt(min(1,(entities.players[b].jump.time==0&&entities.players[b].index!=this.index?1.25:1)-c/ver))*falloff*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].takeDamage(this.damage*sqrt(min(1,(entities.players[b].jump.time==0&&entities.players[b].index!=this.index?1.25:1)-c/ver))*falloff*entities.players[b].selfDamageCheck(this.index,this.crit)*(entities.players[b].construct?1.25:1))*/
						/*if(!entities.players[b].fort){
							print(
								this.damage,sqrt(1-c/ver),falloff,
								this.damage*sqrt(1-c/ver)*falloff*entities.players[b].selfDamageCheck(this.index,this.crit)
							)
						}*/
						//entities.players[b].generalizedTake(this)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y-entities.players[b].height/2)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].previous.position.y-entities.players[b].height/2)
						/*let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let pivot=entities.players[b].assort.stickyJump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)*/
						//let launch=min(1,2-2*c/ver)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						/*let launch=min(1,1.5+(entities.players[b].index==this.index?0.5:0)-1.5*c/105)*
							(entities.players[b].jump.time==0?(entities.players[b].velocity.y<0?3:1.5):1)*
							(entities.players[b].position.x<this.position.x&&entities.players[b].velocity.x>0||entities.players[b].position.x>this.position.x&&entities.players[b].velocity.x<0?0.5:1)*/
						//if(entities.players[b].index==this.index&&c<105){
							/*entities.players[b].velocity.x+=7.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=11.25*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()*/
							/*entities.players[b].knockback(7.5*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(11.25*min(1,1.5-1.5*c/105),dir,1,0.5)*/
							/*entities.players[b].knockbackSet(6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(3*launch,dir,1,1)
							entities.players[b].assort.stickyJump=true
						}else if(entities.players[b].index!=this.index&&c<105){*/
							/*entities.players[b].velocity.x+=4.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=2.4*min(1,1.2-1.2*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=1.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=0.8*min(1,1.2-1.2*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()*/
							/*entities.players[b].velocity.x+=5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=7.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()*/
							/*entities.players[b].knockback(4.5*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(4.5*min(1,1.5-1.5*c/105),dir,1,0.5)*/
							/*entities.players[b].knockbackSet(6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(3*launch,dir,1,1)
							entities.players[b].thrown=0.1
							//entities.players[b].stuckTime=max(ceil(min(15,22.5*(1-c/105))),entities.players[b].stuckTime)
						}
						//entities.players[b].stuckTime=max(ceil(min(10,15*(1-c/105))),entities.players[b].stuckTime)
						if(this.type==448&&c<105&&!entities.players[b].fort){
							entities.players[b].invisBuff=max(entities.players[b].invisBuff,120*(1.5-c/105))
						}
					}
				}*/
				if(this.type==372){
					for(let b=0,lb=entities.projectiles.length;b<lb;b++){
						if(entities.projectiles[b].active&&entities.projectiles[b].type==this.type&&entities.projectiles[b].index==this.index&&entities.projectiles[b].timer>=30){
							entities.projectiles[b].delay+=10
						}else if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<radius+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
							entities.projectiles[b].defuse()
						}
					}
				}else{
					for(let b=0,lb=entities.projectiles.length;b<lb;b++){
						if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
							let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
							if(c<100&&!this.onTeam(entities.projectiles[b])){
								let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
								entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
								entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
								entities.projectiles[b].launch=true
								entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
								entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
								entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
								entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
								entities.projectiles[b].stop=false
								entities.projectiles[b].stopAnim=1
							}
						}
					}
				}
			break
			case 351:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1)*(game.classWeapon&&this.id==entities.players[b].id&&this.id>0?0.25:1))
						entities.players[b].generalizedTake(this)
						if(this.index==entities.players[b].index){
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3)))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=4*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=4*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
						}else{
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
						}
					}
				}
			break
			case 352:
				radius=150*min(1,0.5+this.timer*0.05)
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].gasTime=max(entities.players[b].gasTime,max(4,ceil(5*(1-c/ver))))
						entities.players[b].gasser=this.index
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<radius+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
						entities.projectiles[b].defuse()
					}
				}
				for(let b=0,lb=10;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,b/lb*360+random(0,360/lb),this.id,this.base.damage*0.25,10,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].speed*=random(0.5,1)
				}
			break
			case 353: case 508:
				radius=this.type==508?225:240
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&((this.id==0?1:0)!=(entities.players[b].id==0?1:0)||this.id==-1||entities.players[b].id==-1||game.pvp&&(this.id!=entities.players[b].id||!rules.teamMode&&!entities.players[b].fort)||this.index==entities.players[b].index)){
						entities.players[b].takeDamage(this.damage*min(1,1.25*(1-c/ver))*(this.index==entities.players[b].index?0.375:1))
						entities.players[b].generalizedTake(this)
						if(entities.players[b].index!=this.index&&c<ver){
							let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=6.75*min(1,1.5-1.5*c/ver)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=3.6*min(1,1.2-1.2*c/ver)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=6.75*min(1,1.5-1.5*c/ver)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=3.6*min(1,1.2-1.2*c/ver)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
						}
					}
				}
			break
			case 356:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					//let launch=min(1,2-2*c/ver)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)
					let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(12*launch,dir,1,1)
						entities.players[b].knockbackForce(2*launch,dir,1,1)
					}
				}
			break
			case 359:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(entities.players[b].construct?5:1)*(entities.players[b].fort?2:1))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(10*(1.5-c/ver),dir,1,1)
						entities.players[b].knockbackForce(1.5-c/ver,dir,1,1)
					}
				}
			break
			case 360:
				radius=150+constrain(this.timer*0.125-15,0,15)
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*sqrt(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 362:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						//let stall=60*(1-c/ver*0.5)
						let stall=30*(1-c/ver*0.5)
						entities.players[b].weapon.cooldown+=stall
						entities.players[b].subWeaponA.cooldown+=stall
						entities.players[b].subWeaponB.cooldown+=stall
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 368:
				//mark sticky (stickyjumper)
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						let jump=entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let pivot=jump?0.8:1
						//let launch=min(1,2-2*c/ver*pivot)*(jump?3:1)
						let launch=min(1,2-2*c/ver*pivot)*(jump?(entities.players[b].index==this.index?3:2):1)
						if(entities.players[b].index!=this.index){
							entities.players[b].takeDamage(this.damage*sqrt(min(1,1-c/ver))*pivot*entities.players[b].selfDamageCheck(this.index,this.crit))
							entities.players[b].generalizedTake(this)
						}
						//entities.players[b].velocity.y=min(0,entities.players[b].velocity.y)
						/*if(this.position.y>entities.players[b].position.y){
							entities.players[b].velocity.y=min(0,entities.players[b].velocity.y)
						}*/
						entities.players[b].knockbackSet(6*launch,dir,1,1)
						entities.players[b].knockbackSetForce(3*launch,dir,1,1)
						/*entities.players[b].knockbackSet(20*launch,dir,1,1)
						entities.players[b].knockbackSetForce(2*launch,dir,1,1)*/
						//entities.players[b].thrown=0.08
						entities.players[b].assort.stickyJump=true
						entities.players[b].juggle=true
					}
				}
				/*for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let jump=entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump
						let pivot=jump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(jump?3:1)
						if(entities.players[b].index!=this.index){
							entities.players[b].takeDamage(this.damage*sqrt(min(1,1-c/ver))*pivot*entities.players[b].selfDamageCheck(this.index,this.crit))
							entities.players[b].generalizedTake(this)
						}
						entities.players[b].knockbackSet(6*launch,dir,1,1)
						entities.players[b].knockbackSetForce(3.6*launch,dir,1,1)
						entities.players[b].assort.stickyJump=true
						entities.players[b].thrown=0.1375
						entities.players[b].stuckTime=max(entities.players[b].stuckTime,15)
					}
				}*/
				//radius=110+constrain(this.timer*0.125-15,0,15)
				//radius=105+constrain(this.timer*0.125-15,0,15)+(this.stop?5:0)
				//falloff=min(1,0.5+max(0,(this.timer-150)/300)*0.5+max(0,750-dist(this.position.x,this.position.y,this.base.position.x,this.base.position.y))/300*0.5)
				/*falloff=1
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<(entities.players[b].index==this.index?130:radius)&&(this.validExplodeTarget(entities.players[b])||entities.players[b].index==this.index)){
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y-entities.players[b].height/2)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].previous.position.y-entities.players[b].height/2)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let pivot=entities.players[b].assort.stickyJump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)*/
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						/*let launch=min(1,1.5+(entities.players[b].index==this.index?0.5:0)-1.5*c/105)*
							(entities.players[b].jump.time==0?(entities.players[b].velocity.y<0?3:1.5):1)*
							(entities.players[b].position.x<this.position.x&&entities.players[b].velocity.x>0||entities.players[b].position.x>this.position.x&&entities.players[b].velocity.x<0?0.5:1)*/
						/*if(entities.players[b].index!=this.index){
							entities.players[b].takeDamage(this.damage*sqrt(min(1,(entities.players[b].jump.time==0&&entities.players[b].index!=this.index?1.25:1)-c/ver))*falloff*entities.players[b].selfDamageCheck(this.index,this.crit)*//**(entities.players[b].construct?1.25:1)*///)
							//entities.players[b].takeDamage(this.damage*min(1,(entities.players[b].jump.time==0?1.25:1)-c/ver)*falloff*entities.players[b].selfDamageCheck(this.index,this.crit)/**(entities.players[b].construct?1.25:1)*/)
							//entities.players[b].generalizedTake(this)
							//if(c<105){
							//if(c<110){
								/*entities.players[b].velocity.x+=2.25*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
								entities.players[b].velocity.y-=1.2*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
								entities.players[b].lastingForce[0]+=0.75*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
								entities.players[b].lastingForce[1]-=0.4*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()*/
								/*entities.players[b].velocity.x+=5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
								entities.players[b].velocity.y-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
								entities.players[b].lastingForce[0]+=7.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
								entities.players[b].lastingForce[1]-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()*/
								/*entities.players[b].knockback(4.5*min(1,1.5-1.5*c/105),dir,1,0.8)
								entities.players[b].knockbackForce(4.5*min(1,1.5-1.5*c/105),dir,1,0.5)*/
								/*entities.players[b].knockbackSet(6*launch,dir,1,1)
								entities.players[b].knockbackSetForce(3*launch,dir,1,1)
								entities.players[b].thrown=0.1*/
								//entities.players[b].stuckTime=max(ceil(min(10,15*(1-c/105))),entities.players[b].stuckTime)
							/*}
						}else{*/
							/*entities.players[b].velocity.x+=9*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=7.2*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=13.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=7.2*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()*/
							/*entities.players[b].knockback(7.5*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(11.25*min(1,1.5-1.5*c/105),dir,1,0.5)*/
							/*entities.players[b].knockbackSet(6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(3*launch,dir,1,1)
							entities.players[b].assort.stickyJump=true
						}*/
						//entities.players[b].stuckTime=max(ceil(min(10,15*(1-c/105))),entities.players[b].stuckTime)
						//note to self: the above two blocks are in swapped order to the regular sticky code
					//}
				//}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 370:
				radius=102
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			/*case 372:
				//mark sticky
				radius=110+constrain(this.timer*0.125-15,0,15)
				//radius=105+constrain(this.timer*0.125-15,0,15)+(this.stop?5:0)
				//falloff=min(1,0.5+max(0,(this.timer-150)/300)*0.5+max(0,750-dist(this.position.x,this.position.y,this.base.position.x,this.base.position.y))/300*0.5)
				falloff=1
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*min(1,(entities.players[b].jump.time==0&&entities.players[b].index!=this.index?1.25:1)-c/ver)*falloff*entities.players[b].selfDamageCheck(this.index,this.crit)/**(entities.players[b].construct?1.25:1)x/)
						entities.players[b].generalizedTake(this)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y-entities.players[b].height/2)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].previous.position.y-entities.players[b].height/2)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let pivot=entities.players[b].assort.stickyJump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)
						//let launch=min(1,2-2*c/ver)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						/*let launch=min(1,1.5+(entities.players[b].index==this.index?0.5:0)-1.5*c/105)*
							(entities.players[b].jump.time==0?(entities.players[b].velocity.y<0?3:1.5):1)*
							(entities.players[b].position.x<this.position.x&&entities.players[b].velocity.x>0||entities.players[b].position.x>this.position.x&&entities.players[b].velocity.x<0?0.5:1)x/
						if(entities.players[b].index==this.index&&c<110){
							/*entities.players[b].velocity.x+=7.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=11.25*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].knockback(7.5*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(11.25*min(1,1.5-1.5*c/105),dir,1,0.5)x/
							entities.players[b].knockbackSet(6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(3*launch,dir,1,1)
							entities.players[b].assort.stickyJump=true
						//}else if(entities.players[b].index!=this.index&&c<100){
						}else if(entities.players[b].index!=this.index&&c<110){
							/*entities.players[b].velocity.x+=4.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=2.4*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=1.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=0.8*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].velocity.x+=5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=7.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].knockback(4.5*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(4.5*min(1,1.5-1.5*c/105),dir,1,0.5)x/
							entities.players[b].knockbackSet(6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(3*launch,dir,1,1)
							entities.players[b].thrown=0.1
							//entities.players[b].stuckTime=max(ceil(min(15,22.5*(1-c/105))),entities.players[b].stuckTime)
						}
						//entities.players[b].stuckTime=max(ceil(min(10,15*(1-c/105))),entities.players[b].stuckTime)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].active&&entities.projectiles[b].type==this.type&&entities.projectiles[b].index==this.index&&entities.projectiles[b].timer>=30){
						entities.projectiles[b].delay+=10
					}else if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<radius+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
						entities.projectiles[b].defuse()
					}
				}
			break*/
			case 375:
				let count375=9//this.fail?6:9
				let turn375=random(0,360/count375)
				for(let b=0,lb=count375;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,376,this.direction+turn375+b/lb*360,this.id,this.base.damage,300,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].fail=this.fail
				}
			break
			case 376: case 520:
				radius=75
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*(c.fort||c.construct?2.5:1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 377:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 378:
				radius=90
				totalHeal=0
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver){
						let base=entities.players[b].life
						if(this.onTeam(entities.players[b])&&this.index!=entities.players[b].index){
							entities.players[b].life=min(entities.players[b].life+this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1)*(min(2,entities.players[b].base.life/125)),max(entities.players[b].life,entities.players[b].base.life*2))
						}else if(this.validExplodeTarget(entities.players[b])&&this.index!=entities.players[b].index){
							entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
							entities.players[b].generalizedTake(this)
						}
						if(entities.players[b].life>base){
							totalHeal+=entities.players[b].life-base
						}
					}
				}
				if(totalHeal>0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].stats.healing+=totalHeal
							entities.players[d].stats.lifeHealing+=totalHeal
							entities.players[d].stats.subHealing[this.subWeapon]+=totalHeal
						}
					}
				}
			break
			case 379:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					//if(entities.players[b].explodable()&&c<ver&&(this.validExplodeTarget(entities.players[b])||game.classWeapon&&this.id==entities.players[b].id&&this.id>0)){
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*(entities.players[b].index==this.index?0.25:1)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(30*(1.5-c/ver),dir,1,1)
					}
				}
			break
			case 384:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*((1-c/ver)**1.5)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 385:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-(this.hitTime==0?this.timer:this.hitTime)/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
				this.hitTime=this.timer
			break
			case 389:
				radius=165
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*(2+min(3,this.base.time/60))*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 392: case 509:
				//mark sticky
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						let jump=entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let pivot=jump?0.8:1
						//let launch=min(1,2-2*c/ver*pivot)*(jump?3:1)
						let launch=min(1,2-2*c/ver*pivot)*(jump?(entities.players[b].index==this.index?3:2):1)
						entities.players[b].takeDamage(this.damage*sqrt(min(1,1-c/ver))*pivot*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						//entities.players[b].velocity.y=min(0,entities.players[b].velocity.y)
						/*if(this.position.y>entities.players[b].position.y){
							entities.players[b].velocity.y=min(0,entities.players[b].velocity.y)
						}*/
						if(this.type==392){
							entities.players[b].knockbackSet(3.6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(1.8*launch,dir,1,1)
						}else if(this.type==509){
							entities.players[b].knockbackSet(4.8*launch,dir,1,1)
							entities.players[b].knockbackSetForce(2.4*launch,dir,1,1)
						}
						//entities.players[b].thrown=0
						entities.players[b].assort.stickyJump=true
						entities.players[b].juggle=true
					}
				}
				/*for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let jump=entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump
						let pivot=jump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(jump?3:1)
						if(entities.players[b].index!=this.index){
							entities.players[b].takeDamage(this.damage*sqrt(min(1,1-c/ver))*pivot*entities.players[b].selfDamageCheck(this.index,this.crit))
							entities.players[b].generalizedTake(this)
						}
						if(this.type==392){
							entities.players[b].knockbackSet(3.6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(1.8*launch,dir,1,1)
						}else if(this.type==509){
							entities.players[b].knockbackSet(4.8*launch,dir,1,1)
							entities.players[b].knockbackSetForce(2.4*launch,dir,1,1)
						}
						entities.players[b].assort.stickyJump=true
						entities.players[b].thrown=0.1375
						entities.players[b].stuckTime=max(entities.players[b].stuckTime,15)
					}
				}*/
				//radius=90
				//radius=90+constrain(this.timer*0.125-15,0,15)+(this.stop?5:0)
				//falloff=min(1,0.5+max(0,(this.timer-150)/300)*0.5+max(0,750-dist(this.position.x,this.position.y,this.base.position.x,this.base.position.y))/300*0.5)
				//falloff=1
				/*for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*min(1,(entities.players[b].jump.time==0&&entities.players[b].index!=this.index?1.25:1)-c/ver)*falloff*entities.players[b].selfDamageCheck(this.index,this.crit)/**(entities.players[b].construct?1.25:1)x/)
						entities.players[b].generalizedTake(this)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y-entities.players[b].height/2)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].previous.position.y-entities.players[b].height/2)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let pivot=entities.players[b].assort.stickyJump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)
						//let launch=min(1,2-2*c/ver)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						//let launch=min(1,2-2*c/90)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						/*let launch=min(1,1.5+(entities.players[b].index==this.index?0.5:0)-1.5*c/90)*
							(entities.players[b].jump.time==0?(entities.players[b].velocity.y<0?3:1.5):1)*
							(entities.players[b].position.x<this.position.x&&entities.players[b].velocity.x>0||entities.players[b].position.x>this.position.x&&entities.players[b].velocity.x<0?0.5:1)x/
						if(entities.players[b].index==this.index&&c<90){
							/*entities.players[b].velocity.x+=4.5*min(0.6,1-c/90)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=3.6*min(0.6,1-c/90)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=6.75*min(0.6,1-c/90)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=3.6*min(0.6,1-c/90)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].knockback(4.5*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(6.75*min(1,1.5-1.5*c/105),dir,1,0.5)x/
							if(this.type==392){
								entities.players[b].knockbackSet(3.6*launch,dir,1,1)
								entities.players[b].knockbackSetForce(1.8*launch,dir,1,1)
							}else if(this.type==509){
								entities.players[b].knockbackSet(4.8*launch,dir,1,1)
								entities.players[b].knockbackSetForce(2.4*launch,dir,1,1)
							}
							entities.players[b].assort.stickyJump=true
						}else if(entities.players[b].index!=this.index&&c<90){
							/*entities.players[b].velocity.x+=2.7*min(0.6,1-c/90)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=1.44*min(0.6,1-c/90)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=0.9*min(0.6,1-c/90)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=0.48*min(0.6,1-c/90)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].velocity.x+=3*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=3.6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=4.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=3.6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].knockback(2.7*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(2.7*min(1,1.5-1.5*c/105),dir,1,0.5)x/
							if(this.type==392){
								entities.players[b].knockbackSet(3.6*launch,dir,1,1)
								entities.players[b].knockbackSetForce(1.8*launch,dir,1,1)
							}else if(this.type==509){
								entities.players[b].knockbackSet(4.8*launch,dir,1,1)
								entities.players[b].knockbackSetForce(2.4*launch,dir,1,1)
							}
							entities.players[b].thrown=0.1
							//entities.players[b].stuckTime=max(ceil(min(15,22.5*(1-c/90))),entities.players[b].stuckTime)
						}
						//entities.players[b].stuckTime=max(ceil(min(10,15*(1-c/105))),entities.players[b].stuckTime)
					}
				}*/
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<80&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*10)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*10)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 406: case 482:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],2)
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*5/9*(entities.players[b].index==this.index?1.5:1))
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*2/3*(entities.players[b].index==this.index?1.5:1))
						entities.players[b].takeDamage(this.damage*(1-c/ver)*2/3*(entities.players[b].index==this.index?1.5:1)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 412:
				for(let b=0,lb=10;b<lb;b++){
					let dir=random(0,360/lb)+b/lb*360
					//this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,dir,this.id,this.base.damage*0.25,10,this.crit,this.index))
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,dir,this.id,this.base.damage*0.5,10,this.crit,this.index))
					let c=entities.projectiles[entities.projectiles.length-1]
                    c.position.x+=c.speed*lsin(c.direction)*5
				    c.position.y-=c.speed*lcos(c.direction)*5
				}
			break
			case 413:
				//radius=this.type==462?75:87.5
				radius=80
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.detTime==0?1:1-(60-this.detTime)/60*0.4))
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.detTime==0?1:1-(60-this.detTime)/60*0.25))
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.detTime==0?1:1-(60-this.detTime)/60*0.2))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 416: case 468: case 472:
				radius=60
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						if(this.type==472&&!entities.players[b].immune()){
							entities.players[b].freezeTime=max(entities.players[b].freezeTime,120)
						}
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					//if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<50+this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
					if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<radius+this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
						entities.projectiles[b].defuse()
					}
				}
			break
			case 425:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*min(1,1.4-this.bounces*0.4)*entities.players[b].selfDamageCheck(this.index,this.crit))
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*min(1,1.25-this.bounces*0.25)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].takeDamage(this.damage*(1-c/ver)*min(1,1.2-this.bounces*0.2)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 430:
				radius=105
				let total430=0
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					//if(entities.players[b].explodable()&&c<ver&&(this.validExplodeTarget(entities.players[b])||game.classWeapon&&this.id==entities.players[b].id&&this.id>0)){
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dmg=this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1)*(game.classWeapon&&this.id==entities.players[b].id&&this.id>0?0.5:1)
						entities.players[b].takeDamage(dmg)
						entities.players[b].generalizedTake(this)
						if(entities.players[b].index!=this.index){
							total430+=dmg*(entities.players[b].id==0?0.5:1)
						}
					}
				}
				if(total430>0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=min(entities.players[d].life+min(40,total430/2),entities.players[d].base.life)
						}
					}
				}
			break
			/*case 438:
				//mark sticky (actually time bomb)
				radius=105
				//falloff=min(1,0.5+max(0,750-dist(this.position.x,this.position.y,this.base.position.x,this.base.position.y))/300*0.5)
				falloff=1
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*min(1,(entities.players[b].jump.time==0&&entities.players[b].index!=this.index?1.25:1)-c/ver)*falloff*entities.players[b].selfDamageCheck(this.index,this.crit)/**(entities.players[b].construct?1.25:1)x/)
						entities.players[b].generalizedTake(this)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y-entities.players[b].height/2)
						//let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].previous.position.y-entities.players[b].height/2)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-(entities.players[b].position.y<this.position.y?entities.players[b].position.y:entities.players[b].previous.position.y)-entities.players[b].height/2)
						let pivot=entities.players[b].assort.stickyJump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)
						//let launch=min(1,2-2*c/ver)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump?3:1)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						//let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)*(this.stop?1:0.6)
						/*let launch=min(1,1.5+(entities.players[b].index==this.index?0.5:0)-1.5*c/105)*
							(entities.players[b].jump.time==0?(entities.players[b].velocity.y<0?3:1.5):1)*
							(entities.players[b].position.x<this.position.x&&entities.players[b].velocity.x>0||entities.players[b].position.x>this.position.x&&entities.players[b].velocity.x<0?0.5:1)x/
						if(entities.players[b].index!=this.index&&c<105){
							/*entities.players[b].velocity.x+=4.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=2.4*min(1,1.2-1.2*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=1.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=0.8*min(1,1.2-1.2*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].velocity.x+=5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=7.5*min(1,1.5-1.5*c/105)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=6*min(1,1.5-1.5*c/105)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()x/
							/*entities.players[b].knockback(4.5*min(1,1.5-1.5*c/105),dir,1,0.8)
							entities.players[b].knockbackForce(4.5*min(1,1.5-1.5*c/105),dir,1,0.5)x/
							entities.players[b].knockbackSet(6*launch,dir,1,1)
							entities.players[b].knockbackSetForce(3*launch,dir,1,1)
							entities.players[b].thrown=0.1
							//entities.players[b].stuckTime=max(ceil(min(15,22.5*(1-c/105))),entities.players[b].stuckTime)
						}
						//entities.players[b].stuckTime=max(ceil(min(10,15*(1-c/105))),entities.players[b].stuckTime)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break*/
			case 445:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 447: case 475:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(entities.players[b].fort?1:0.5)*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						if(!entities.players[b].immune()){
							entities.players[b].vulnerableTime=min(entities.players[b].vulnerableTime+360*(1-c*0.8/radius),720)
							entities.players[b].DOT.damage+=this.damage/720*(1-c*0.8/radius)
							entities.players[b].DOT.active=min(entities.players[b].DOT.active+360*(1-c*0.8/radius),720)
							entities.players[b].DOT.inflictor=this
						}
					}
				}
			break
			case 452:
				//radius=100*min(1,0.5+this.timer*0.05)
				radius=100*min(1,0.5+this.timer*0.1)
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*2)
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*1.2)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*1.5)
						entities.players[b].generalizedTake(this)
						entities.players[b].gasBurst(2,this.id,this.index)
						if(entities.players[b].chillTime>0){
							entities.players[b].chillTime=0
						}
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<radius+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
						entities.projectiles[b].defuse()
					}
				}
				for(let b=0,lb=10;b<lb;b++){
					//this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,b/lb*360+random(0,360/lb),this.id,this.base.damage*0.25,10,this.crit,this.index))
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,b/lb*360+random(0,360/lb),this.id,this.base.damage/6,10,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].speed*=random(0.5,1)
				}
			break
			case 458:
				radius=80
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*min(1,1.2-this.bounces*0.2)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 462:
				radius=64
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.detTime==0?1:1-(60-this.detTime)/30*0.4))
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.detTime==0?1:1-(60-this.detTime)/30*0.25))
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.detTime==0?1:1-(60-this.detTime)/30*0.2))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 466:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*((1-c/ver)**2)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 469:
				radius=102
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						if(!entities.players[b].immune()){
							entities.players[b].stunTime=max(entities.players[b].stunTime,30*(1-0.5*c/ver))
						}
					}
				}
			break
			case 471:
				radius=180
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].weaponRules.explodable&&entities.players[b].playerData.name!='ReusableBuster'&&entities.players[b].life>0&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let d=entities.players[b]
						d.takeDamage(this.damage*(1-c/ver))
						d.generalizedTake(this)
						d.DOT.damage+=this.damage/600
						d.DOT.active=max(d.DOT.active,600)
						d.DOT.inflictor=this
						d.vulnerableTime=max(d.vulnerableTime,600)
						d.confuseTime=max(d.confuseTime,600)
					}
				}
			break
			case 473:
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let radius=entities.players[b].construct?120:100
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(entities.players[b].construct?5:1))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y)
						entities.players[b].knockback(5*(1.5-c/ver),dir,1,1)
						entities.players[b].knockbackForce(1.5-c/ver,dir,1,1)
					}
				}
			break
			case 484:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						if(!entities.players[b].immune()&&c<ver*0.8){
							//entities.players[b].dizzyTime=max(entities.players[b].dizzyTime+360*(1-c/ver*1.25),720)
							entities.players[b].dizzyTime=min(entities.players[b].dizzyTime+max(0,360*(1-c/ver*1.25)),720)
						}
					}
				}
			break
			case 489:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 490:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 493:
				radius=80
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 494: case 498: case 567:
				//radius=100
				//radius=135
				radius=this.fail?60:120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].takeDamage(this.damage*sqrt(1-c/ver)*min(1,0.5+this.timer/30))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 495:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*0.5)
						entities.players[b].generalizedTake(this)
					}
				}
				for(let b=0,lb=10;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,1,random(0,360),this.id,this.base.damage,random(1,60),this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].speed*=random(0.4,1)
				}
			break
			case 496:
				radius=180
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])&&!entities.players[b].immune()){
						entities.players[b].DOT.damage+=this.damage*(1-c/ver)/7200
						//entities.players[b].DOT.active+=5
						entities.players[b].DOT.active=min(entities.players[b].DOT.active+5,300)
						entities.players[b].collect.time=min(entities.players[b].collect.time+15,450)
						entities.players[b].DOT.inflictor=this
					}
				}
			break
			case 500:
				//radius=135
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
				for(let b=0,lb=10;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,1,random(0,360),this.id,this.base.damage*random(0.2,0.3),random(15,60),this.crit,this.index))
					//entities.projectiles[entities.projectiles.length-1].speed*=random(0.4,1)
					entities.projectiles[entities.projectiles.length-1].speed*=random(0.8,1)
				}
			break
			case 501:
				radius=135
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					//let launch=min(1,2-2*c/ver)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)
					let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(12*launch,dir,1,1)
						entities.players[b].knockbackForce(2*launch,dir,1,1)
					}
				}
			break
			case 506:
				radius=90
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 512:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let sdc=entities.players[b].selfDamageCheck(this.index,this.crit)
						entities.players[b].takeDamage(this.damage*(entities.players[b].fort?2:1)*(1-c/ver)*sdc)
						entities.players[b].generalizedTake(this)
						if(!entities.players[b].immune()){
							entities.players[b].vulnerableTime=min(entities.players[b].vulnerableTime+360*(1-c*0.8/radius)*sdc,720)
							entities.players[b].DOT.damage+=this.damage/90*(1-c*0.8/radius)
							//entities.players[b].DOT.damage+=this.damage/90*(1-c*0.8/radius)*entities.players[b].selfDamageCheck(this.index,this.crit)
							entities.players[b].DOT.active=min(entities.players[b].DOT.active+360*(1-c*0.8/radius)*sdc,720)
							entities.players[b].DOT.inflictor=this
						}
					}
				}
			break
			case 516: case 523:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*constrain(1.2-this.timer/this.base.time*4,0.2,1),1)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*constrain(1.2-this.timer/this.base.time*8,0.2,1),1)
						entities.players[b].generalizedTake(this)
					}
				}
				//note an anticannon projectiles moves 48 pixels per frame while a regular rocket moves 20
				//thus projectile expiry for it will be twice as fast
			break
			case 519:
				radius=130
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
				if(!this.fail){
					let count519=5
					let turn519=random(0,360/count519)
					for(let b=0,lb=count519;b<lb;b++){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,520,this.direction+turn519+b/lb*360,this.id,this.base.damage*0.5,300,this.crit,this.index))
						entities.projectiles[entities.projectiles.length-1].fail=this.fail
					}
				}
			break
			case 521:
				radius=100
				totalHeal=0
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver){
						let base=entities.players[b].life
						if(this.onTeam(entities.players[b])&&this.index!=entities.players[b].index){
							//entities.players[b].life=min(entities.players[b].life+this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(min(2,entities.players[b].base.life/125)),max(entities.players[b].life,entities.players[b].base.life*2))
							entities.players[b].life=min(entities.players[b].life+this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit),max(entities.players[b].life,entities.players[b].base.life*2))
						}else if(this.validExplodeTarget(entities.players[b])&&this.index!=entities.players[b].index){
							entities.players[b].takeDamage(this.damage*(1-c/ver))
							entities.players[b].generalizedTake(this)
						}
						if(entities.players[b].life>base){
							totalHeal+=entities.players[b].life-base
						}
					}
				}
				if(totalHeal>0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].stats.healing+=totalHeal
							entities.players[d].stats.lifeHealing+=totalHeal
							entities.players[d].stats.subHealing[this.subWeapon]+=totalHeal
						}
					}
				}
				this.velocity.x=0
				this.velocity.y=0
			break
			case 524:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1)*(game.classWeapon&&this.id==entities.players[b].id&&this.id>0?0.25:1))
						entities.players[b].generalizedTake(this)
						if(this.index==entities.players[b].index){
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3)))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=4*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=4*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
						}else{
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
						}
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 525:
				radius=135
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					//let launch=min(1,2-2*c/ver)*(entities.players[b].jump.time==0&&entities.players[b].velocity.y<0?3:1)
					let launch=min(1,2-2*c/105)*(entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0?3:1)
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit)*(this.detTime==0?1:1-(60-this.detTime)/60*0.2))
						entities.players[b].generalizedTake(this)
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						entities.players[b].knockback(12*launch,dir,1,1)
						entities.players[b].knockbackForce(3*launch,dir,1,1)
						entities.players[b].thrown=0.1375
						entities.players[b].stuckTime=max(entities.players[b].stuckTime,15)
					}
				}
			break
			case 526:
				radius=225
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*min(1,1.5*(1-c/ver))*(this.index==entities.players[b].index?0.5:1))
						entities.players[b].generalizedTake(this)
						if(c>1){
							let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=6.75*min(1,1.5-1.5*c/ver)*lsin(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=3.6*min(1,1.2-1.2*c/ver)*lcos(dir)*(this.index==entities.players[b].index?1.5:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=6.75*min(1,1.5-1.5*c/ver)*lsin(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.x)*0.2)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=3.6*min(1,1.2-1.2*c/ver)*lcos(dir)*(this.index==entities.players[b].index?2.25:1)/(1+abs(entities.players[b].velocity.y)*0.2)*entities.players[b].getKnockback()
						}
					}
				}
			break
			case 527:
				radius=160
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*(2+min(3,this.base.time/60))*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 528:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-(this.hitTime==0?this.timer:this.hitTime)/this.base.time*4,0.2,1))
						entities.players[b].generalizedTake(this)
						if(this.index==entities.players[b].index){
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3)))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=4*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=4*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+3))*entities.players[b].getKnockback()
						}else{
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(atan2(entities.players[b].position.x-this.previous.position.x,this.previous.position.y-entities.players[b].position.y))*entities.players[b].getKnockback()
						}
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
				this.hitTime=this.timer
				this.velocity.x*=0.5
				this.velocity.y*=0.5
			break
			case 530:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						//let pos=entities.players[b].index==this.index?this.position:this.previous.position
						//if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump){
						/*if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()){
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y+3)
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(dir))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=5*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}else{
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}*/
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						/*let dir=this.timer<=1?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
							atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)*/
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 531:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-(this.hitTime==0?this.timer:this.hitTime)/this.base.time*4,0.2,1))
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						//let pos=entities.players[b].index==this.index?this.position:this.previous.position
						//if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump){
						/*if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()){
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y+3)
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(dir))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=5*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}else{
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}*/
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
				this.hitTime=this.timer
				this.velocity.x*=0.5
				this.velocity.y*=0.5
			break
			case 532:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*((1-c/ver)**2)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*((1-c/ver)**2)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						//let pos=entities.players[b].index==this.index?this.position:this.previous.position
						//if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump){
						/*if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()){
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y+3)
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(dir))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=5*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}else{
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}*/
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 533:
				radius=105
				let total533=0
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					//if(entities.players[b].explodable()&&c<ver&&(this.validExplodeTarget(entities.players[b])||game.classWeapon&&this.id==entities.players[b].id&&this.id>0)){
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						/*let dmg=this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1)*(game.classWeapon&&this.id==entities.players[b].id&&this.id>0?0.5:1)
						entities.players[b].takeDamage(dmg)*/
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						let dmg=this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff
						entities.players[b].takeDamage(dmg)
						entities.players[b].generalizedTake(this)
						if(entities.players[b].index!=this.index){
							//total533+=dmg*(entities.players[b].id==0?0.5:1)
							//total533+=dmg*0.5
							total533+=dmg
						}
						//let pos=entities.players[b].index==this.index?this.position:this.previous.position
						//if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump){
						/*if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()){
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y+3)
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(dir))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=5*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}else{
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}*/
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
				if(total533>0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							//entities.players[d].life=min(entities.players[d].life+min(80,total533),entities.players[d].base.life)
							entities.players[d].life=min(entities.players[d].life+min(40,total533),entities.players[d].base.life)
						}
					}
				}
			break
			case 534: case 537:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1)*(this.id==entities.players[b].id?0:1))
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						if(this.id!=entities.players[b].id){
							//entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
							entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
							entities.players[b].generalizedTake(this)
						}
						//let pos=entities.players[b].index==this.index?this.position:this.previous.position
						//if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump){
						/*if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()){
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y+3)
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(dir))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=5*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}else{
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}*/
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 535:
				radius=150
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						//entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						//let pos=entities.players[b].index==this.index?this.position:this.previous.position
						//if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump){
						/*if(entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()){
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y+3)
							entities.players[b].velocity.x+=22.5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=min(15,22.5*(1.5-c/ver)*lcos(dir))*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=5*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=5*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}else{
							let dir=atan2(entities.players[b].position.x-pos.x,pos.y-entities.players[b].position.y)
							entities.players[b].velocity.x+=15*(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].velocity.y-=15*(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[0]+=(1.5-c/ver)*lsin(dir)*entities.players[b].getKnockback()
							entities.players[b].lastingForce[1]-=(1.5-c/ver)*lcos(dir)*entities.players[b].getKnockback()
						}*/
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 536:
				radius=125
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*sqrt(1-c/ver)*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
					}
				}
				for(let b=0,lb=12;b<lb;b++){
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,1,random(0,360),this.id,this.base.damage*random(0.1,0.2),random(15,60),this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].speed*=random(0.8,1)
				}
			break
			case 538:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let dir=atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y)
						let jump=entities.players[b].jump.time==0&&entities.players[b].jump.active>0&&entities.players[b].velocity.y<0||entities.players[b].assort.stickyJump
						let pivot=jump?0.8:1
						let launch=min(1,2-2*c/ver*pivot)*(jump?3:1)
						entities.players[b].takeDamage(this.damage*sqrt(min(1,1-c/ver))*pivot*entities.players[b].selfDamageCheck(this.index,this.crit))
						entities.players[b].generalizedTake(this)
						entities.players[b].knockbackSet(6*launch,dir,1,1)
						entities.players[b].knockbackSetForce(3*launch,dir,1,1)
						entities.players[b].assort.stickyJump=true
						entities.players[b].juggle=true
						if(this.type==448&&c<105&&!entities.players[b].fort){
							entities.players[b].invisBuff=max(entities.players[b].invisBuff,120*(1.5-c/105))
						}
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 540:
				radius=100
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver)*constrain(1.2-this.timer/this.base.time*8,0.2,1)*min(1,0.5+this.timer*0.25),1)
						entities.players[b].generalizedTake(this)
					}
				}
				//same note as 523
			break			
			case 543:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						//let dir=this.timer<=1?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
						let dir=this.timer<=0?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
							atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 544:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						//let dir=this.timer<=1?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
						let dir=this.timer<=0?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
							atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
				this.hitTime=this.timer
				this.velocity.x*=0.5
				this.velocity.y*=0.5
			break
			case 545:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*((1-c/ver)**2)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						//let dir=this.timer<=1?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
						let dir=this.timer<=0?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
							atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 546:
				radius=105
				let total546=0
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						let dmg=this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff
						entities.players[b].takeDamage(dmg)
						entities.players[b].generalizedTake(this)
						if(entities.players[b].index!=this.index){
							total546+=dmg
						}
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						//let dir=this.timer<=1?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
						let dir=this.timer<=0?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
							atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
				if(total546>0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=min(entities.players[d].life+min(40,total546),entities.players[d].base.life)
						}
					}
				}
			break
			case 547:
				radius=105
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						if(this.id!=entities.players[b].id){
							entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
							entities.players[b].generalizedTake(this)
						}
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						//let dir=this.timer<=1?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
						let dir=this.timer<=0?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
							atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 548:
				//radius=150
				radius=135
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.timer<5&&entities.players[b].index==this.index?radius:this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						falloff=constrain(1.2-this.timer/this.base.time*4,0.2,1)
						entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*falloff)
						entities.players[b].generalizedTake(this)
						let jump=entities.players[b].jump.time==0||entities.players[b].assort.stickyJump||entities.players[b].checkJump()
						let launch=min(1,2-2*c/ver)*(jump?(entities.players[b].index==this.index?3:2):1)*falloff
						//let dir=this.timer<=1?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
						let dir=this.timer<=0?atan2(entities.players[b].position.x-this.position.x-this.base.velocity.x,this.position.y+this.base.velocity.y-entities.players[b].position.y+5):
							atan2(entities.players[b].position.x-this.position.x,this.position.y-entities.players[b].position.y+5)
						entities.players[b].knockbackSet(15*launch,dir,1,1)
						entities.players[b].knockbackSetForce(1.5*launch,dir,1,1)
					}
				}
				for(let b=0,lb=entities.projectiles.length;b<lb;b++){
					if(entities.projectiles[b].rules.stickybomb&&entities.projectiles[b].active){
						let c=dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)
						if(c<100&&!this.onTeam(entities.projectiles[b])){
							let dir=atan2(this.position.x-entities.projectiles[b].position.x,this.position.y-entities.projectiles[b].position.y)
							entities.projectiles[b].velocity.x=(lsin(entities.projectiles[b].stopPlane)*3-lsin(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].velocity.y=(lcos(entities.projectiles[b].stopPlane)*3-lcos(dir)*12)*min(1,1.5-1.5*c/100)
							entities.projectiles[b].launch=true
							entities.projectiles[b].position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.x+=lsin(entities.projectiles[b].stopPlane)
							entities.projectiles[b].previous.position.y+=lcos(entities.projectiles[b].stopPlane)
							entities.projectiles[b].stop=false
							entities.projectiles[b].stopAnim=1
						}
					}
				}
			break
			case 565:
				radius=90
				totalHeal=0
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver){
						let base=entities.players[b].life
						if(this.onTeam(entities.players[b])&&this.index!=entities.players[b].index){
							entities.players[b].life=min(entities.players[b].life+this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1),max(entities.players[b].life,entities.players[b].base.life*2))
						}else if(this.validExplodeTarget(entities.players[b])&&this.index!=entities.players[b].index){
							entities.players[b].takeDamage(this.damage*(1-c/ver)*0.8*entities.players[b].selfDamageCheck(this.index,this.crit)*constrain(1.2-this.timer/this.base.time*4,0.2,1))
							entities.players[b].generalizedTake(this)
						}
						if(entities.players[b].life>base){
							totalHeal+=entities.players[b].life-base
						}
					}
				}
				if(totalHeal>0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].stats.healing+=totalHeal
							entities.players[d].stats.lifeHealing+=totalHeal
							entities.players[d].stats.subHealing[this.subWeapon]+=totalHeal
						}
					}
				}
			break
			case 568:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						entities.players[b].takeDamage(this.damage*(1-c/ver))
						entities.players[b].generalizedTake(this)
					}
				}
			break
			case 569:
				radius=120
				for(let b=0,lb=entities.players.length;b<lb;b++){
					let c=this.distExplosion(entities.players[b],0)
					let ver=this.validExplodeRadius(c,radius,entities.players[b])
					if(entities.players[b].explodable()&&c<ver&&this.validExplodeTarget(entities.players[b])){
						let sdc=entities.players[b].selfDamageCheck(this.index,this.crit)
						entities.players[b].takeDamage(this.damage*(entities.players[b].fort?2:1)*(1-c/ver)*sdc)
						entities.players[b].generalizedTake(this)
						if(!entities.players[b].immune()){
							entities.players[b].vulnerableTime=min(entities.players[b].vulnerableTime+360*(1-c*0.8/radius)*sdc,720)
							entities.players[b].DOT.damage+=this.damage/240*(1-c*0.8/radius)
							entities.players[b].DOT.active=min(entities.players[b].DOT.active+360*(1-c*0.8/radius)*sdc,720)
							entities.players[b].DOT.inflictor=this
						}
					}
				}
			break
		}
		for(let b=0,lb=entities.projectiles.length;b<lb;b++){
			if(entities.projectiles[b].type==457&&dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<radius+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
				entities.projectiles[b].active=false
				entities.projectiles[b].explode()
			}
		}
		//mark ex
	}
	attemptDet(){
		if(this.active&&(
			this.type==284||this.type==286||this.type==329||this.type==349||this.type==368||this.type==372||this.type==392||this.type==417||this.type==435||this.type==448||
			this.type==509||this.type==538
		)){
			let id=((game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id)
			let inputSet=this.id==0||id>game.gaming?[game.det[id]>0,false]:[
				inputs.release[game.gaming==1?1:game.gaming==2&&id==1?2:id-1][0]||game.det[id]>0,
				inputs.release[game.gaming==1?1:game.gaming==2&&id==1?2:id-1][1]
			]
			if(inputSet[0]){
				this.det=5
				//this.det=10
			}
			if(id>0&&id<=game.gaming&&this.timer>5&&this.timer<15&&!this.stop&&inputs.tap[game.gaming==1?1:game.gaming==2&&id==1?2:id-1][3]){
				this.autoDet=true
			}
			if(this.det>0||this.autoDet){
				if(this.timer>=this.detTick&&this.active&&!(this.type==372&&this.delay>0)){
					for(let a=0,la=entities.players.length;a<la;a++){
						if(entities.players[a].index==this.index){
							if(
								this.autoDet&&this.stop||!this.autoDet&&(
									lsin(entities.players[a].direction.main)<0&&this.position.x<entities.players[a].position.x||
									lsin(entities.players[a].direction.main)>0&&this.position.x>entities.players[a].position.x||
									abs(this.position.x-entities.players[a].position.x)<75&&
									abs(this.position.y-entities.players[a].position.y)<150+entities.players[a].height*0.5
								)&&
								!(this.type==417&&this.detTimer>0)
							){
								if(this.type==417){
									this.dets--
									if(this.dets<=0){
										this.active=false
									}else{
										this.detTimer=10
									}
								}else{
									this.active=false
								}
								this.explode()
								if(this.autoDet){
									/*game.det[id]=2
									this.autoDet=false*/
									for(let b=0,lb=entities.projectiles.length;b<lb;b++){
										if(
											entities.projectiles[b].index==this.index&&
											entities.projectiles[b].projectileIndex!=this.projectileIndex&&
											entities.projectiles[b].timer>=entities.projectiles[b].detTick&&
											entities.projectiles[b].active&&
											!(entities.projectiles[b].type==372&&entities.projectiles[b].delay>0)
										){
											if(
												(
													this.position.x<entities.players[a].position.x&&entities.projectiles[b].position.x<entities.players[a].position.x||
													this.position.x>entities.players[a].position.x&&entities.projectiles[b].position.x>entities.players[a].position.x||
													abs(entities.projectiles[b].position.x-entities.players[a].position.x)<75&&
													abs(entities.projectiles[b].position.y-entities.players[a].position.y)<150+entities.players[a].height*0.5
												)&&
												!(entities.projectiles[b].type==417&&entities.projectiles[b].detTimer>0)
											){
												if(entities.projectiles[b].type==417){
													entities.projectiles[b].dets--
													if(entities.projectiles[b].dets<=0){
														entities.projectiles[b].active=false
													}else{
														entities.projectiles[b].detTimer=10
													}
												}else{
													entities.projectiles[b].active=false
												}
												entities.projectiles[b].explode()
											}
										}
									}
									this.autoDet=false
								}
							}
							break
						}
					}
				}
				if(this.det>0){
					this.det--
				}
			}
		}
	}
	addProjectile(projectile){
		projectile.subWeapon=this.subWeapon
		entities.projectiles.push(projectile)
	}
	defuse(){
		this.active=false
		if(this.rules.stickybomb){
			this.fail=true
		}else if(this.type==375||this.type==519){
			this.fail=true
			this.explode()
		}else if(this.rules.exploder){
			this.damage*=0.25
			this.base.damage*=0.25
			this.explode()
		}
	}
	defusonate(){
		this.active=false
		if(this.rules.exploder){
			this.damage*=0.5
			this.base.damage*=0.5
			this.explode()
		}
	}
    update(){
		this.timer++
		if(this.rules.fader1){
			this.fade=smoothAnim(this.fade,this.active,0,1,10)
		}else if(this.rules.fader2){
			this.fade=smoothAnim(this.fade,this.active,0,1,90)
		}else if(this.rules.fader3){
			this.fade=0
		}else if(this.rules.fader4){
			this.fade=smoothAnim(this.fade,this.active,0,1,60)
		}else if(this.type==358){
			this.fade-=0.2
		}else if(this.type==406){
			this.fade-=0.1
		}else if(this.type==416||this.type==468||this.type==472){
			this.fade=smoothAnim(this.fade,this.active,0,1,this.time<=0?15:60)
		}else if(this.type==444){
			this.fade=smoothAnim(this.fade,this.active,0,1,3)
		}else if(this.type==446||this.type==477||this.type==478||this.type==551||this.type==552||this.type==553||this.type==554||this.type==555||this.type==556){
			this.fade-=0.25
		}else if(this.type==494||this.type==498||this.type==510||this.type==567){
			this.fade=smoothAnim(this.fade,this.active,0,1,30)
		}else{
			this.fade=smoothAnim(this.fade,this.active,0,1,5)
		}
        if(this.fade<=0){
			this.remove=true
			if((this.type==451||this.type==476||this.type==511)&&this.hit.length==0){
				for(let a=0,la=entities.players.length;a<la;a++){
					if(entities.players[a].index==this.index&&!entities.players[a].sidekick&&entities.players[a].assort.penalty>=0){
						entities.players[a].assort.penalty++
						if(entities.players[a].assort.penalty>=12){
							//entities.players[a].life=max(entities.players[a].life-this.damage*4,1)
							entities.players[a].life=max(entities.players[a].life-80,1)
							//entities.players[a].collect.life=entities.players[a].life
							//entities.players[a].collect.time=max(entities.players[a].collect.time,450)
							entities.players[a].collect.time=max(entities.players[a].collect.time,150)
						}
					}
				}
			}
        }
		let nudge=this.classification.partisan?300:50
		if((game.level==3||game.level==7)&&this.position.y>game.edge[1]){
			this.position.y=0
			this.previous.position.y=0
		}else if((game.level==3||game.level==7||game.level==16)&&this.position.x>game.edge[0]){
			this.position.x=0
			this.previous.position.x=0
		}else if((game.level==3||game.level==7)&&this.position.y<0){
			this.position.y=game.edge[1]
			this.previous.position.y=game.edge[1]
		}else if((game.level==3||game.level==7||game.level==16)&&this.position.x<0){
			this.position.x=game.edge[0]
			this.previous.position.x=game.edge[0]
		}else if((this.position.x<-nudge||this.position.x>game.edge[0]+nudge||this.position.y<-nudge-500||this.position.y>game.edge[1]+nudge)){
			this.active=false
		}
		this.previous.position.x=this.position.x
		this.previous.position.y=this.position.y
		switch(this.type){
			case 5: case 8: case 17: case 28: case 29: case 30: case 34: case 35: case 42: case 51:
			case 52: case 60: case 61: case 62: case 65: case 68: case 69: case 70: case 73: case 83:
			case 95: case 97: case 98: case 102: case 104: case 106: case 107: case 110: case 111: case 113:
			case 114: case 115: case 116: case 117: case 118: case 119: case 120: case 121: case 122: case 123:
			case 124: case 128: case 129: case 131: case 132: case 134: case 135: case 136: case 137: case 138:
			case 139: case 140: case 141: case 142: case 143: case 144: case 145: case 146: case 147: case 156:
			case 157: case 158: case 159: case 160: case 161: case 162: case 163: case 164: case 165: case 166:
			case 168: case 169: case 170: case 171: case 172: case 176: case 177: case 178: case 179: case 180:
			case 181: case 182: case 183: case 184: case 200: case 201: case 205: case 206: case 209: case 210:
			case 211: case 216: case 220: case 221: case 224: case 226: case 227: case 228: case 233: case 235:
			case 240: case 243: case 244: case 245: case 246: case 247: case 248: case 250: case 252: case 258:
			case 259: case 260: case 261: case 263: case 264: case 267: case 268: case 272: case 277: case 282:
			case 283: case 284: case 285: case 286: case 289: case 290: case 291: case 292: case 293: case 295:
			case 296: case 301: case 303: case 304: case 305: case 311: case 312: case 314: case 315: case 318:
			case 323: case 326: case 328: case 329: case 344: case 349: case 353: case 356: case 359: case 360:
			case 366: case 367: case 368: case 372: case 373: case 375: case 376: case 383: case 389: case 392:
			case 402: case 404: case 410: case 412: case 413: case 416: case 417: case 425: case 431: case 435:
			case 437: case 438: case 447: case 448: case 450: case 453: case 457: case 458: case 462: case 463:
			case 464: case 468: case 472: case 473: case 474: case 475: case 484: case 485: case 490: case 493:
			case 495: case 496: case 499: case 500: case 501: case 508: case 509: case 512: case 514: case 515:
			case 518: case 519: case 520: case 521: case 525: case 526: case 527: case 536: case 538: case 542:
			case 549: case 558: case 559: case 560: case 561: case 562: case 563: case 568: case 569:
				delete this.past[0]
				this.past.splice(0,1)
				this.past.push([this.position.x,this.position.y])
				if(this.rules.physBall){
					this.velocity.y*=0.98
				}
				if(this.bounceTimer>0){
					this.bounceTimer--
				}
			break
		}
        for(let a=0,la=this.stun>0?2:this.rules.slow?2:this.rules.fast?6:4;a<la;a++){
			switch(this.type){
				case 1: case 2: case 4: case 6: case 7: case 9: case 10: case 11: case 12: case 13:
				case 14: case 15: case 16: case 18: case 19: case 20: case 21: case 22: case 23: case 24:
				case 25: case 26: case 27: case 31: case 32: case 33: case 36: case 37: case 38: case 39:
				case 40: case 41: case 43: case 44: case 45: case 46: case 47: case 48: case 49: case 50:
				case 53: case 54: case 55: case 56: case 57: case 58: case 59: case 63: case 64: case 66:
				case 67: case 71: case 72: case 74: case 75: case 76: case 77: case 78: case 79: case 81:
				case 82: case 84: case 86: case 87: case 88: case 90: case 94: case 99: case 100: case 101:
				case 105: case 109: case 125: case 127: case 130: case 151: case 152: case 155: case 167: case 175:
				case 186: case 187: case 188: case 189: case 192: case 202: case 203: case 207: case 212: case 215:
				case 217: case 218: case 219: case 225: case 231: case 232: case 249: case 251: case 273: case 276:
				case 279: case 281: case 298: case 299: case 306: case 308: case 313: case 317: case 321: case 322:
				case 324: case 325: case 327: case 331: case 332: case 335: case 336: case 337: case 338: case 339:
				case 340: case 341: case 342: case 343: case 345: case 346: case 347: case 348: case 350: case 351:
				case 355: case 357: case 361: case 362: case 364: case 369: case 378: case 379: case 381: case 382:
				case 384: case 386: case 387: case 388: case 396: case 403: case 407: case 408: case 409: case 411:
				case 414: case 418: case 419: case 420: case 421: case 422: case 423: case 428: case 429: case 430:
				case 432: case 434: case 436: case 439: case 440: case 441: case 442: case 443: case 445: case 451:
				case 454: case 456: case 459: case 460: case 461: case 465: case 466: case 467: case 476: case 480:
				case 482: case 492: case 497: case 503: case 507: case 511: case 516: case 517: case 523: case 524:
				case 529: case 530: case 532: case 533: case 534: case 537: case 540: case 541: case 543: case 545:
				case 546: case 547: case 557: case 565:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}
				break
				case 3: case 153: case 377: case 471:
					if(this.active){
						this.active=false
						this.explode()
					}
				break
				case 5: case 17: case 28: case 30: case 34: case 35: case 51: case 52: case 60: case 61: case 62:
				case 65: case 68: case 73: case 83: case 97: case 98: case 102: case 104: case 106: case 110: case 131:
				case 135: case 136: case 147: case 166: case 169: case 170: case 176: case 226: case 235: case 240: case 258:
				case 264: case 277: case 285: case 289: case 290: case 291: case 293: case 296: case 303: case 311: case 312:
				case 326: case 344: case 353: case 356: case 359: case 366: case 367: case 376: case 383: case 389: case 390:
				case 391: case 402: case 410: case 412: case 413: case 416: case 425: case 431: case 447: case 450: case 453:
				case 457: case 458: case 462: case 463: case 464: case 468: case 472: case 473: case 474: case 475: case 484:
				case 485: case 490: case 493: case 495: case 496: case 499: case 500: case 501: case 508: case 512: case 518:
				case 520: case 521: case 525: case 526: case 527: case 536: case 542: case 549: case 558: case 559: case 560:
				case 561: case 562: case 563: case 569:
					if(this.type==240&&this.timer%20==0&&a==0&&this.active){
						this.velocity.y*=-1
					}
					if(this.type==326&&!this.active&&a==0){
						this.velocity.x*=0.8
						if(this.timer%3==0){
							this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,random(0,360),this.id,this.base.damage*0.4,10,this.crit,this.index))
						}
					}else if((this.type==416||this.type==468||this.type==472)&&a==0){
						if(!this.active&&!this.fail&&this.fade>0){
							this.velocity.x*=0.95
							//this.velocity.y*=0.95
							this.velocity.y*=0.99
							if(this.timer%3==0){
								this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,this.type==472?189:6,random(0,360),this.id,this.base.damage*0.4,10,this.crit,this.index))
							}
							if(this.fade<0.25&&this.dets>0){
								this.dets=0
								this.detTimer=10
								this.explode()
							}
						}else if(this.type==468&&this.active){
							this.velocity.y*=0.95
						}
						if(this.detTimer>0){
							this.detTimer--
							this.remove=false
						}
					}
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					if(this.type==402&&this.hitting>0){
						this.hitting--
						this.position.x+=this.velocity.x/12
						this.position.y+=this.velocity.y/12
						this.velocity.y+=0.05
					}else{
						this.position.x+=this.velocity.x/4
						this.position.y+=this.velocity.y/4
						if(this.type==366){
							this.velocity.y+=0.05
						}else if(
							this.rules.physBouncer&&
							!((this.type==416||this.type==468||this.type==472)&&this.active)&&
							!(this.type==484&&!this.active)
						){
							this.velocity.y+=0.1
						}
					}
					if(this.type==484&&!this.active){
						this.velocity.x=0
						this.velocity.y=0
					}
					if((this.type==135||this.type==169||this.type==311)&&this.bounces==0){
						this.position.x+=this.velocity.y/12*(0.5+min(this.timer/30,2))*lcos(this.time*6)*this.twistMult
						this.position.y-=this.velocity.x/12*(0.5+min(this.timer/30,2))*lcos(this.time*6)*this.twistMult
						if(a==3){
							this.effectiveDirection=atan2(
								this.velocity.x+this.velocity.y/3*(0.5+min(this.timer/30,2))*lcos(this.time*6),
								this.velocity.y-this.velocity.x/3*(0.5+min(this.timer/30,2))*lcos(this.time*6)
							)
						}
					}
					if((this.type==136||this.type==170||this.type==312)&&this.bounces==0){
						this.position.x-=this.velocity.y/12*(0.5+min(this.timer/30,2))*lcos(this.time*6)*this.twistMult
						this.position.y+=this.velocity.x/12*(0.5+min(this.timer/30,2))*lcos(this.time*6)*this.twistMult
						if(a==3){
							this.effectiveDirection=atan2(
								this.velocity.x-this.velocity.y/3*(0.5+min(this.timer/30,2))*lcos(this.time*6),
								this.velocity.y+this.velocity.x/3*(0.5+min(this.timer/30,2))*lcos(this.time*6)
							)
						}
					}
					if((this.type==463||this.type==464)&&this.bounces==0){
						this.position.x+=this.velocity.y/20*(0.5+min(this.timer/30,2))*lcos(this.time*15)*this.twistMult*(this.type*2-927)
						this.position.y-=this.velocity.x/20*(0.5+min(this.timer/30,2))*lcos(this.time*15)*this.twistMult*(this.type*2-927)
						if(a==3){
							this.effectiveDirection=atan2(
								this.velocity.x+this.velocity.y/3*(0.5+min(this.timer/30,2))*lcos(this.time*6),
								this.velocity.y-this.velocity.x/3*(0.5+min(this.timer/30,2))*lcos(this.time*6)
							)
						}
					}
					if((this.type==353||this.type==508||this.type==526)&&this.active&&this.time>=15){
						this.active=false
						this.explode()
					}
					if((this.type==413||this.type==462||this.type==525)&&this.detTime>0&&a==0&&this.active){
						this.detTime--
						if(this.detTime<=0){
							this.active=false
							this.explode()
						}
					}
					if((this.type==485||this.type==542)&&a==0&&this.active){
						for(let b=0,lb=entities.players.length;b<lb;b++){
							if(
								(entities.players[b].id!=this.id&&!(!game.pvp&&entities.players[b].id>0&&this.id>0))&&
								entities.players[b].rules.class&&(
									lsin(entities.players[b].direction.main)<0&&this.position.x<entities.players[b].position.x||
									lsin(entities.players[b].direction.main)>0&&this.position.x>entities.players[b].position.x
								)&&
								distPos(this,entities.players[b])<100
							){
								entities.players[b].manage[2]=true
							}
						}
					}
					if(this.type==366&&a==3){
						this.travel+=abs(this.position.x-this.previous.position.x)
					}
				break
				case 8: case 107: case 244: case 267: case 282: case 292:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%(this.type==244||this.type==282?10:this.type==107?20:15)==0&&this.active&&a==0){
						let minimum=300
						let hits=0
						for(let a=0,la=entities.players.length;a<la;a++){
							if(dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)<150){
								let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
								if(this.type==292){
									if(hits==0){
										this.velocity.x=0
										this.velocity.y=0
									}
									this.velocity.x-=6*lsin(dir)
									this.velocity.y+=6*lcos(dir)
									hits++
								}
							}
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(hits>0&&this.type==292){
							this.velocity.x/=hits
							this.velocity.y/=hits
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									if(this.type==267){
										for(let b=0,lb=4;b<lb;b++){
											this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.time+b*90)*13.5,this.position.y+lcos(this.time+b*90)*13.5,1,atan2(entities.players[a].position.x-(this.position.x+lsin(this.time+b*90)*13.5),(this.position.y+lcos(this.time+b*90)*13.5)-entities.players[a].position.y),this.id,this.base.damage/2,30,this.crit,this.index))
										}
									}else{
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/2,30,this.crit,this.index))
									}
									if(this.type==282){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,145,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage,120,this.crit,this.index,[this.projectileIndex]))
									}
									a=la
								}
							}
						}
					}
				break
				case 29:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%15==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,5,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/2,120,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 42:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%6==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/4,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 69:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%15==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,86,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage*0.8,60,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 70:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%30==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,8,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage,240,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 80:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%5==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.direction=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
									a=la
								}
							}
						}
					}
				break
				case 85:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.active&&a==0){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,6,random(0,360),this.id,this.base.damage/5,10,this.crit,this.index))
					}
				break
				case 89: case 103: case 193: case 194: case 195: case 270: case 297: case 310: case 330: case 398:
				case 433: case 481:
					if(this.type==398){
						this.position.x+=this.speed*lsin(this.direction)
				    	this.position.y-=this.speed*lcos(this.direction)
						if(a==0){
							this.width*=36
							this.height*=36
						}
					}
					if(a==0){
						if(this.type==433||this.type==481){
							if(this.timer%4==0&&this.active){
								let dir=random(0,360)
								let power=random(6,10)
								this.shocks.push({fade:1,branches:[],dir:dir})
								let active=[{length:random(6,18),angle:dir+180+random(-5,5),origin:[lsin(dir)*60,lcos(dir)*60]}]
								active[0].end=[
									active[0].origin[0]+lsin(active[0].angle)*active[0].length,
									active[0].origin[1]+lcos(active[0].angle)*active[0].length
								]
								while(active.length>0&&this.shocks[this.shocks.length-1].branches.length<power){
									if(active[0].length<6){
										if(floor(random(0,2))==0){
											active.push(
												{length:random(3,7.5),angle:active[0].angle+random(20,40)*(floor(random(0,2))*2-1),origin:[
													active[0].end[0],
													active[0].end[1]
												]}
											)
											active[active.length-1].end=[
												active[active.length-1].origin[0]+lsin(active[active.length-1].angle)*active[active.length-1].length,
												active[active.length-1].origin[1]+lcos(active[active.length-1].angle)*active[active.length-1].length
											]
										}
									}else{
										if(floor(random(0,4))==0){
											active.push(
												{length:random(3,7.5),angle:active[0].angle+random(30,70)*(floor(random(0,2))*2-1),origin:[
													active[0].end[0],
													active[0].end[1]
												]}
											)
											active[active.length-1].end=[
												active[active.length-1].origin[0]+lsin(active[active.length-1].angle)*active[active.length-1].length,
												active[active.length-1].origin[1]+lcos(active[active.length-1].angle)*active[active.length-1].length
											]
										}
										active.push(
											{length:random(6,18),angle:active[0].angle+random(20,40)*(floor(random(0,2))*2-1),origin:[
												active[0].end[0],
												active[0].end[1]
											]}
										)
										active[active.length-1].end=[
											active[active.length-1].origin[0]+lsin(active[active.length-1].angle)*active[active.length-1].length,
											active[active.length-1].origin[1]+lcos(active[active.length-1].angle)*active[active.length-1].length
										]
									}
									this.shocks[this.shocks.length-1].branches.push(active[0])
									active.splice(0,1)
								}
								this.shocks[this.shocks.length-1].branches=this.shocks[this.shocks.length-1].branches.filter(branch=>dist(branch.end[0],branch.end[1],0,0)<60)
							}
							for(let a=0,la=this.shocks.length;a<la;a++){
								this.shocks[a].fade-=0.1
								if(this.shocks[a].fade<=0){
									this.shocks.splice(a,1)
									a--
									la--
								}
							}
						}else{
							if(this.timer%8==0&&this.active){
								this.shocks.push([random(0,360),random(0,360),1])
							}
							for(let a=0,la=this.shocks.length;a<la;a++){
								this.shocks[a][2]-=0.05
								if(this.shocks[a][2]<=0){
									this.shocks.splice(a,1)
									a--
									la--
								}
							}
						}
					}
					if(this.type==103&&a==0){
						for(let b=0,lb=entities.projectiles.length;b<lb;b++){
							if(inBoxBox(this,entities.projectiles[b])&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
								entities.projectiles[b].active=false
								if(entities.projectiles[b].rules.exploder){
									entities.projectiles[b].explode()
								}
							}
						}
					}else if(this.type==270){
						if(this.timer%30==0&&this.active&&a==0){
							let minimum=450
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
									minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
								}
							}
							if(minimum<450){
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
										for(let b=0,lb=4;b<lb;b++){
											this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.time+b*90)*60,this.position.y+lcos(this.time+b*90)*60,1,atan2(entities.players[a].position.x-(this.position.x+lsin(this.time+b*90)*60),(this.position.y+lcos(this.time+b*90)*60)-entities.players[a].position.y),this.id,this.base.damage*50,30,this.crit,this.index))
										}
										a=la
									}
								}
							}
						}
					}else if(this.type==297){
						for(let b=0,lb=entities.players.length;b<lb;b++){
							if(inBoxBox(this,entities.players[b])&&(((this.id==0?1:0)!=(entities.players[b].id==0?1:0)||this.id==-1||game.pvp&&this.id!=entities.players[b].id))){
								let dir=atan2(this.position.x-entities.players[b].position.x,this.position.y-entities.players[b].position.y)
								entities.players[b].velocity.x+=lsin(dir)*0.4*entities.players[b].getKnockback()
								entities.players[b].velocity.y+=lcos(dir)*0.4*entities.players[b].getKnockback()
							}
						}
					}
				break
				case 91: case 92: case 93: case 108: case 204: case 208: case 237: case 238: case 239: case 275: case 302:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					this.velocity.x=this.speed*lsin(this.direction)
				    this.velocity.y=-this.speed*lcos(this.direction)
					if(this.type==237){
						this.direction+=this.speed*0.06
					}else if(this.type==238){
						this.direction-=this.speed*0.06
					}
					if(this.type==275){
						if(this.active){
							if(this.time<this.base.time*0.3||this.time>=this.base.time*0.8){
								this.speed-=this.base.speed/this.base.time*(this.type==239?0.72:0.48)
							}else{
								this.speed=lsin((this.time-this.base.time*0.8)/(this.base.time*0.5)*1440)*5
							}
						}else{
							this.speed*=0.9
						}
					}else{
						if(this.active){
							this.speed-=this.base.speed/this.base.time*(this.type==239?0.72:0.48)
						}else{
							this.speed*=0.9
						}
					}
					if(this.type==93&&this.timer%5==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction+(this.speed<0?0:180),this.id,this.base.damage*0.5,30,this.crit,this.index))
					}
					if(this.speed<0&&!this.trigger){
						this.trigger=true
						this.hit=[]
					}else if(this.speed>0&&this.trigger&&this.type==275){
						this.trigger=false
						this.hit=[]
					}
					this.spin+=this.speed
					if(this.type==204&&this.speed<0&&this.visible>0){
						this.visible-=1/60
					}
					//if(this.width<16){
						//this.width+=2
					//}
					//if(this.height<16){
						//this.height+=2
					//}
				break
				case 95:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%5==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)+random(-5,5),this.id,this.base.damage/2,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 96:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					this.velocity.x=this.speed*lsin(this.direction)
				    this.velocity.y=-this.speed*lcos(this.direction)
					if(this.active){
						this.speed+=this.base.speed/this.base.time*10*0.48*(this.trigger==2||this.trigger==3?1:-1)
					}else{
						this.speed*=0.9
					}
					if(this.type==93&&this.timer%4==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction+(this.speed<0?0:180),this.id,this.base.damage,30,this.crit,this.index))
					}
					if(this.speed<0&&this.trigger==0){
						this.trigger=1
						this.hit=[]
					}
					if(this.speed<-this.base.speed&&this.trigger==1){
						this.trigger=2
					}
					if(this.speed>0&&this.trigger==2){
						this.trigger=3
						this.hit=[]
					}
					if(this.speed>this.base.speed&&this.trigger==3){
						this.trigger=0
					}
					this.spin+=this.speed
				break
				case 111: case 134: case 138: case 139: case 140: case 141: case 142: case 143: case 144: case 157:
				case 158: case 159: case 160: case 161: case 162: case 164: case 165: case 233: case 248: case 252:
				case 259: case 260: case 261: case 268: case 272: case 283: case 301: case 328: case 373: case 404:
				case 437:
					if(a==1){
						if((this.damage<300||this.type==437)&&game.pvp&&this.active&&this.type!=404&&this.fade>=0.25){
							for(let b=0,lb=entities.projectiles.length;b<lb;b++){
								if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active&&!entities.projectiles[b].rules.passer){
									if(entities.projectiles[b].damage>this.base.damage){
										this.active=false
									}else{
										let mult=(entities.projectiles[b].classification.partisan?1:4)
										let harm=min(entities.projectiles[b].damage,this.damage/mult)
										entities.projectiles[b].damage-=harm
										this.damage-=harm*mult
										//print(this.damage,this.time)
										if(entities.projectiles[b].damage<=0||this.type==437){
											entities.projectiles[b].defusonate()
										}
										if(this.damage<=0){
											this.active=false
										}
									}
								}
							}
						}
						if(this.goal>=entities.players.length||this.goal>=0&&entities.players[this.goal].index!=
							this.index||this.goal<0){
							this.goal=-1
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].index==this.index&&!entities.players[a].sidekick){
									this.goal=a
								}
							}
						}
						if(this.type==404){
							if(this.attack!=0){
								this.attackTimer++
							}else{
								this.attackTimer=0
							}
						}
						if(this.type==404&&this.bumpTime>0){
							this.bumpTime--
						}else if(this.goal>=0){
							let dir=this.type==138?
								atan2(entities.players[this.goal].position.x+lsin(entities.players[this.goal].direction.main)*200+lsin((this.time+this.offset)*10)*15-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*10)*15-this.position.y):
								this.type==144?
								atan2(entities.players[this.goal].position.x+lsin(entities.players[this.goal].direction.main)*100+lsin((this.time+this.offset)*6)*10-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*6)*10-60-this.position.y):
								this.type==162?
								atan2(entities.players[this.goal].position.x+lsin(entities.players[this.goal].direction.main)*50+lsin((this.time+this.offset)*10)*15-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*10)*15-90-this.position.y):
								this.type==261||this.type==373?
								atan2(entities.players[this.goal].position.x+lsin((this.time+this.offset)*10)*this.radius-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*10)*this.radius-15-this.position.y):
								this.type==272?
								atan2(entities.players[this.goal].position.x+lsin((this.time+this.offset)*10)*15-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*10)*15-180-this.position.y):
								this.type==283?
								atan2(entities.players[this.goal].position.x+lsin(entities.players[this.goal].direction.main)*100+lsin((this.time+this.offset)*6)*25-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*6)*25-20-this.position.y):
								this.type==404?
								(this.attack==-1?-90:this.attack==1?90:atan2(entities.players[this.goal].position.x+lsin((this.time+this.offset)*13)*12-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*13)*12-5-this.position.y)):
								atan2(entities.players[this.goal].position.x+lsin(entities.players[this.goal].direction.main)*100+lsin((this.time+this.offset)*6)*25-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*6)*25-60-this.position.y)
							this.velocity.x+=lsin(dir)*(this.type==138?1:this.type==144?0.3:0.6)*(this.type==404&&this.attack!=0?2:1)
							this.velocity.y+=lcos(dir)*(this.type==138?1:this.type==144?0.3:0.6)*(this.type==404&&this.attack!=0?2:1)
						}
						this.velocity.x*=(this.type==138?0.92:0.95)
						this.velocity.y*=(this.type==138?0.92:0.95)
					}
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					if(this.goal<entities.players.length){
						switch(this.type){
							case 111: case 144:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 134: case 283: case 437:
								if(this.timer%25==0&&this.active&&a==0){
									let minimum=[450,450,450,450]
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
											let diff=(this.timer%360-dir+360)%360
											for(let b=0,lb=minimum.length;b<lb;b++){
												if(abs(diff-b*90)<75||abs(diff-b*90+360)<75||abs(diff-b*90-360)<75){
													minimum[b]=min(minimum[b],dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
												}
											}
										}
									}
									for(let b=0,lb=minimum.length;b<lb;b++){
										if(minimum[b]<450){
											for(let a=0,la=entities.players.length;a<la;a++){
												if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum[b]==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
													this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*90)*10,this.position.y-lcos(this.timer+b*90)*10,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/(this.type==437?5:10),30,this.crit,this.index))
													a=la
												}
											}
										}
									}
								}
								if(this.type==283&&a==0){
									for(let b=0,lb=entities.projectiles.length;b<lb;b++){
										if(inBoxBox({position:this.position,width:120,height:120},entities.projectiles[b])&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
											entities.projectiles[b].active=false
											if(entities.projectiles[b].rules.exploder){
												entities.projectiles[b].explode()
											}
										}
									}
								}
							break
							case 139:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									let dir=atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)
									this.addProjectile(new projectile(this.layer,this.position.x+lcos(dir)*2,this.position.y+lsin(dir)*2,1,dir,this.id,this.base.damage/2,30,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x-lcos(dir)*2,this.position.y-lsin(dir)*2,1,dir,this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 140:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									let dir=atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,dir,this.id,this.base.damage/2,30,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,dir+20,this.id,this.base.damage/2,30,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,dir-20,this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 141:
								if(this.timer%30==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									let dir=atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)
									this.addProjectile(new projectile(this.layer,this.position.x+lsin(dir)*10,this.position.y-lcos(dir)*10,4,dir,this.id,this.base.damage*2,30,this.crit,this.index))
								}
							break
							case 142:
								if(this.timer%3==0&&this.timer%120<75&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)+random(-5,5),this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 143:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 157:
								if(this.timer%10==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,112,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 158:
								if(this.timer%60==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,130,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage*4,30,this.crit,this.index))
								}
							break
							case 159:
								if(this.timer%45==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									let dir=atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)
									this.addProjectile(new projectile(this.layer,this.position.x+lsin(dir)*10,this.position.y-lcos(dir)*10,4,dir,this.id,this.base.damage*3,30,this.crit,this.index))
								}
							break
							case 160:
								if(this.timer%30==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,168,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage,30,this.crit,this.index))
								}
							break
							case 161:
								if(this.timer%90==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									for(let a=0,la=3;a<la;a++){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,113,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)+a*120,this.id,this.base.damage,300,this.crit,this.index))
									}
								}
							break
							case 162:
								if(this.timer%40==0&&this.active&&a==0){
									let minimum=[450,450,450,450]
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
											let diff=(this.timer%360-dir+360)%360
											for(let b=0,lb=minimum.length;b<lb;b++){
												if(abs(diff-b*90)<75||abs(diff-b*90+360)<75||abs(diff-b*90-360)<75){
													minimum[b]=min(minimum[b],dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
												}
											}
										}
									}
									for(let b=0,lb=minimum.length;b<lb;b++){
										if(minimum[b]<450){
											for(let a=0,la=entities.players.length;a<la;a++){
												if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum[b]==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
													this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*90)*10,this.position.y-lcos(this.timer+b*90)*10,[124,143][b%2],atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage*0.25,300,this.crit,this.index))
													a=la
												}
											}
										}
									}
								}
							break
							case 164:
								if(this.timer%25==0&&this.active&&a==0){
									let minimum=[450,450,450,450,450,450]
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
											let diff=(this.timer%360-dir+360)%360
											for(let b=0,lb=minimum.length;b<lb;b++){
												if(abs(diff-b*60)<75||abs(diff-b*60+360)<75||abs(diff-b*60-360)<75){
													minimum[b]=min(minimum[b],dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
												}
											}
										}
									}
									for(let b=0,lb=minimum.length;b<lb;b++){
										if(minimum[b]<450){
											for(let a=0,la=entities.players.length;a<la;a++){
												if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum[b]==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
													this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*60)*10,this.position.y-lcos(this.timer+b*60)*10,[168,1][b%2],atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/10,[150,30][b%2],this.crit,this.index))
													a=la
												}
											}
										}
									}
								}
							break
							case 165:
								if(this.timer%25==0&&this.active&&a==0){
									let minimum=[450,450,450,450,450]
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
											let diff=(this.timer%360-dir+360)%360
											for(let b=0,lb=minimum.length;b<lb;b++){
												if(abs(diff-b*90)<75||abs(diff-b*90+360)<75||abs(diff-b*90-360)<75||b==4){
													minimum[b]=min(minimum[b],dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
												}
											}
										}
									}
									for(let b=0,lb=minimum.length;b<lb;b++){
										if(minimum[b]<450){
											for(let a=0,la=entities.players.length;a<la;a++){
												if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum[b]==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
													this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*90)*(b==4?0:10),this.position.y-lcos(this.timer+b*90)*(b==4?0:10),1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/10,30,this.crit,this.index))
													a=la
												}
											}
										}
									}
								}
							break
							case 233:
								if(this.timer%25==0&&this.active&&a==0){
									let minimum=450
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
										}
									}
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
											for(let b=0,lb=4;b<lb;b++){
												this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*90)*10,this.position.y-lcos(this.timer+b*90)*10,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/10,30,this.crit,this.index))
											}
											a=la
										}
									}
								}
							break
							case 248:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,20,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage/2,30,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,20,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)-10,this.id,this.base.damage/2,30,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,20,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y)+10,this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 252:
								if(this.timer%25==0&&this.active&&a==0){
									let minimum=450
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
										}
									}
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
											this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,253,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/4,240,this.crit,this.index))
										}
									}
								}
							break
							case 259:
								if(this.active&&a==0){
									if(this.time%360<180){
										let minimum=480
										for(let a=0,la=entities.players.length;a<la;a++){
											if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
												minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
											}
										}
										for(let a=0,la=entities.players.length;a<la;a++){
											if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
												let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
												this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,255,dir,this.id,this.base.damage/100,1,this.crit,this.index))
												entities.projectiles.splice(entities.projectiles.length-1,1)
											}
										}
									}
									if(this.time%120==0){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,114,0,this.id,this.base.damage/4,3600,this.crit,this.index))
										entities.projectiles[entities.projectiles.length-1].velocity.x=0
										entities.projectiles[entities.projectiles.length-1].velocity.y=0
									}
								}
							break
							case 260:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x+18*lcos(this.time),this.position.y-18*lsin(this.time),1,atan2(entities.players[this.goal].pointer.x-(this.position.x+18*lcos(this.time)),(this.position.y-18*lsin(this.time))-entities.players[this.goal].pointer.y),this.id,this.base.damage/2,30,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x-18*lcos(this.time),this.position.y+18*lsin(this.time),1,atan2(entities.players[this.goal].pointer.x-(this.position.x-18*lcos(this.time)),(this.position.y+18*lsin(this.time))-entities.players[this.goal].pointer.y),this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 261:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].attacking){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,lsin(entities.players[this.goal].direction.main)<0?-90:90,this.id,this.base.damage/2,30,this.crit,this.index))
								}
							break
							case 268:
								if(this.timer%25==0&&this.active&&a==0){
									let minimum=[450,450,450,450]
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
											let diff=(this.timer%360-dir+360)%360
											for(let b=0,lb=minimum.length;b<lb;b++){
												if(abs(diff-b*90)<75||abs(diff-b*90+360)<75||abs(diff-b*90-360)<75){
													minimum[b]=min(minimum[b],dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
												}
											}
										}
									}
									for(let b=0,lb=minimum.length;b<lb;b++){
										if(minimum[b]<450){
											for(let a=0,la=entities.players.length;a<la;a++){
												if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum[b]==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
													this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*90)*10,this.position.y-lcos(this.timer+b*90)*10,151,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/10,30,this.crit,this.index))
													a=la
												}
											}
										}
									}
								}
							break
							case 272:
								if(this.active&&a==0&&entities.players[this.goal].pointer.hit){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,255,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage/20,1,this.crit,this.index))
									entities.projectiles.splice(entities.projectiles.length-1,1)
								}
							break
							case 301:
								if(this.timer%25==0&&this.active&&a==0){
									let minimum=[900,900,900,900]
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
											let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
											let diff=(this.timer%360-dir+360)%360
											for(let b=0,lb=minimum.length;b<lb;b++){
												if(abs(diff-b*90)<75||abs(diff-b*90+360)<75||abs(diff-b*90-360)<75){
													minimum[b]=min(minimum[b],dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
												}
											}
										}
									}
									for(let b=0,lb=minimum.length;b<lb;b++){
										if(minimum[b]<900){
											for(let a=0,la=entities.players.length;a<la;a++){
												if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum[b]==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
													this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*90)*10,this.position.y-lcos(this.timer+b*90)*10,4,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage*0.15,30,this.crit,this.index))
													a=la
												}
											}
										}
									}
								}
								if(this.type==283&&a==0){
									for(let b=0,lb=entities.projectiles.length;b<lb;b++){
										if(inBoxBox({position:this.position,width:120,height:120},entities.projectiles[b])&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
											entities.projectiles[b].active=false
											if(entities.projectiles[b].rules.exploder){
												entities.projectiles[b].explode()
											}
										}
									}
								}
							break
							case 328:
								if(this.timer%20==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
									for(let a=0,la=4;a<la;a++){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage/2,30,this.crit,this.index))
										entities.projectiles[entities.projectiles.length-1].speed=8-a
									}
								}
							break
							case 373:
								if(this.active&&a==0&&entities.players[this.goal].assort.firing==29&&(entities.players[this.goal].subWeaponAType==1||entities.players[this.goal].subWeaponAType==4||entities.players[this.goal].subWeaponAType==511||entities.players[this.goal].subWeaponAType==780||entities.players[this.goal].subWeaponAType==802||entities.players[this.goal].subWeaponAType==965||entities.players[this.goal].subWeaponAType==993||entities.players[this.goal].subWeaponAType==994||entities.players[this.goal].subWeaponAType==1023)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,lsin(entities.players[this.goal].direction.main)<0?-90:90,this.id,this.base.damage/(entities.players[this.goal].subWeaponAType==1023?1:entities.players[this.goal].subWeaponAType==802?6:3),30,this.crit,this.index))
								}
							break
						}
					}
				break
				case 112: case 241:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.active&&a==0){
						let minimum=450
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<450){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									let goal=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
									if(
										abs(this.direction-goal)<(this.type==241?6:12)||
										abs(this.direction-goal-360)<(this.type==241?6:12)||
										abs(this.direction-goal+360)<(this.type==241?6:12)
									){
										this.direction=goal
									}else if(
										this.direction>goal-180&&this.direction<goal||
										this.direction>goal-180-360&&this.direction<goal-360||
										this.direction>goal-180+360&&this.direction<goal+360
									){
										this.direction+=(this.type==241?6:12)
									}else if(
										this.direction<goal+180&&this.direction>goal||
										this.direction<goal+180-360&&this.direction>goal-360||
										this.direction<goal+180+360&&this.direction>goal+360
									){
										this.direction-=(this.type==241?6:12)
									}
									a=la
								}
							}
						}
					}
				break
				case 113: case 114: case 115: case 116: case 146: case 156: case 181: case 201: case 205: case 206:
				case 209: case 216: case 220: case 221: case 243: case 250: case 263: case 284: case 286: case 304:
				case 314: case 323: case 329: case 349: case 360: case 368: case 372: case 375: case 392: case 417:
				case 435: case 438: case 448: case 509: case 514: case 519: case 538: case 568:
					//for several weeks this mechanic actually forced players to shoot stickies...
					if(this.rules.stickybomb&&this.type!=360&&/*(this.stop||this.timer>=this.detTick)*/this.stop&&this.active){
						for(let b=0,lb=entities.players.length;b<lb;b++){
							if(
								entities.players[b].effectiveId()>game.gaming&&
								//(entities.players[b].id!=this.id&&!(!game.pvp&&entities.players[b].id>0&&this.id>0))&&
								this.validExplodeTarget(entities.players[b])&&
								entities.players[b].rules.class&&(
									lsin(entities.players[b].direction.main)<0&&this.position.x<entities.players[b].position.x||
									lsin(entities.players[b].direction.main)>0&&this.position.x>entities.players[b].position.x
								)&&
								distPos(this,entities.players[b])<200
							){
								if(shotgun(entities.players[b].subWeaponAData.name)&&entities.players[b].subWeaponA.ammo>0){
									entities.players[b].manage[1]=true
								}else if(
									shotgun(entities.players[b].subWeaponBData.name)&&entities.players[b].subWeaponB.ammo>0/*||
									shotgun(entities.players[b].subWeaponCData.name)&&entities.players[b].subWeaponC.ammo>0*/
								){
									entities.players[b].swapSubWeapons()
									entities.players[b].manage[1]=true
								}else{
									entities.players[b].manage[2]=true
								}
							}
						}
						for(let b=0,lb=entities.projectiles.length;b<lb;b++){
							if(
								entities.projectiles[b].classification.bullet&&
								(entities.projectiles[b].id!=this.id&&!(!game.pvp&&entities.projectiles[b].id>0&&this.id>0))&&
								(
									dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35||
									dist(this.position.x,this.position.y,entities.projectiles[b].previous.position.x*0.5+entities.projectiles[b].position.x*0.5,entities.projectiles[b].previous.position.y*0.5+entities.projectiles[b].position.y*0.5)<this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35
								)
								//(entities.projectiles[b].classification.bullet/*||entities.projectiles[b].type==6||entities.projectiles[b].type==15||entities.projectiles[b].type==276*/)
							){
								this.active=false
								this.fail=true
							}
						}
					}
					if(this.stop){
						if(this.stopAnim>0){
							this.stopAnim-=0.1
						}
						if(this.type==360&&this.active){
							for(let b=0,lb=entities.projectiles.length;b<lb;b++){
								if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<80&&entities.projectiles[b].type==361&&entities.projectiles[b].index==this.index){
									this.active=false
									this.explode()
								}
							}
						}
					}else{
						if(a==2){
							this.midpoint.position.x=this.position.x
							this.midpoint.position.y=this.position.y
						}
						if(this.rules.stickybomb&&this.launch){
							this.velocity.x*=0.995
						}
						this.position.x+=this.velocity.x/4
						this.position.y+=this.velocity.y/4
						this.velocity.y+=0.1
						if(this.type==392&&a==la-1&&!this.launch){
							let R=0.25
							let k=0.5
							let eU=this.timer*k
							let r=R*eU
							let dr=k*R*eU
							let ddr=k*k*R*eU
							let theta=this.timer*12+this.tick*120
							let omega=PI/15
							let a=[
								((ddr-r*omega*omega)*lcos(theta)-(2*dr*omega)*lsin(theta)),
								((ddr-r*omega*omega)*lsin(theta)+(2*dr*omega)*lcos(theta))
							]
							this.velocity.x+=a[0]
							this.velocity.y+=a[1]
						}
						if(this.type==509&&a==la-1&&!this.launch){
							let k=8
							this.velocity.x+=(lsin(this.timer*12+this.tick*120)*min(1,this.timer/30)-lsin((this.timer-1)*12+this.tick*120)*min(1,(this.timer-1)/30))*k
							this.velocity.y+=(lcos(this.timer*12+this.tick*120)*min(1,this.timer/30)-lcos((this.timer-1)*12+this.tick*120)*min(1,(this.timer-1)/30))*k
						}
					}
					if((
						this.type==156&&this.timer==240||
						this.type==205&&this.timer==120||
						this.type==206&&this.timer==20||
						this.type==250&&this.timer==80||
						this.type==375&&this.timer==150||
						(this.type==438||this.type==519)&&this.timer==90/*||
						this.type==568&&this.timer==45*/
						//this.type==568&&this.timer==60
					)&&this.active){
						this.active=false
						this.explode()
					}else if(this.type==568&&this.stop){
						this.det++
						if(this.det>15&&this.active){
							this.active=false
							this.explode()
						}
					}
					if(this.type==417&&this.detTimer>0&&a==0){
						this.detTimer--
					}
					if(
						this.type==284||this.type==286||this.type==329||this.type==349||this.type==368||this.type==372||this.type==392||this.type==417||this.type==435||this.type==448||
						this.type==509||this.type==538
					){
						let id=((game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id)
						//if(a==0&&id>game.gaming&&floor(random(0,10))==0){
						//if(a==0&&id>game.gaming&&this.timer%5==0&&floor(random(0,2))==0){
						if(a==0&&id>game.gaming&&this.timer%5==0&&floor(random(0,1.5))==0){
							if(entities.players.some(player=>!this.onTeam(player)&&distPos(this,player)<50&&player.fade>0.5)&&this.timer>=this.detTick){
								/*for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].index==this.index){
										if(
											(
												lsin(entities.players[a].direction.main)<0&&this.position.x<entities.players[a].position.x||
												lsin(entities.players[a].direction.main)>0&&this.position.x>entities.players[a].position.x||
												abs(this.position.x-entities.players[a].position.x)<75&&
												abs(this.position.y-entities.players[a].position.y)<150+entities.players[a].height*0.5
											)&&
											!(this.type==417&&this.detTimer>0)&&
											distPos(this,entities.players[a])<1000
										){
											game.det[id]=2
										}
										break
									}
								}*/
								game.det[id]=2
							}
						//}else if(a==1){
						}else if(a==0){
							this.attemptDet()
						}
					}
					if(this.type==372&&this.delay>0){
						this.delay--
						if(this.delay==0){
							this.active=false
							this.explode()
						}
					}
					if(this.type==221&&a==0&&this.timer%30==0){
						for(let a=0,la=this.targets.length;a<la;a++){
							let dir=atan2(this.targets[a].x-this.position.x,this.position.y-this.targets[a].y)
							this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,dir,this.id,this.base.damage/4,dist(this.targets[a].x,this.targets[a].y,this.position.x,this.position.y)/6-2,this.crit,this.index))
							entities.projectiles[entities.projectiles.length-1].speed=6
							entities.projectiles[entities.projectiles.length-1].position.x+=sin(dir)*3
							entities.projectiles[entities.projectiles.length-1].position.y-=cos(dir)*3
						}
					}
				break
				case 117: case 245: case 246: case 247:
					if(this.stop){
						if(this.timer>150&&this.timer%(this.type==246?15:this.type==247?20:5)==0&&this.active&&a==0&&this.ammo>0){
							let base=this.type==117||this.type==245?120:300
							let minimum=base
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
									minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
								}
							}
							if(minimum<base){
								if(this.type!=246){
									this.ammo--
								}
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,this.type==247?119:1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/4,this.type==247?300:30,this.crit,this.index))
										entities.projectiles[entities.projectiles.length-1].update()
										a=la
									}
								}
							}
						}
					}else{
						if(a==2){
							this.midpoint.position.x=this.position.x
							this.midpoint.position.y=this.position.y
						}
						this.position.x+=this.velocity.x/4
						this.position.y+=this.velocity.y/4
						this.velocity.y+=0.1
					}
				break
				case 118: case 119: case 121: case 122: case 123: case 124: case 128: case 129: case 132: case 137:
				case 168: case 171: case 184: case 200: case 211: case 295:
					if(a==1){
						if(this.damage<300&&game.pvp&&this.active&&this.fade>=0.25){
							for(let b=0,lb=entities.projectiles.length;b<lb;b++){
								if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active&&!entities.projectiles[b].rules.passer){
									if(entities.projectiles[b].damage>this.base.damage){
										this.active=false
									}else{
										let mult=(entities.projectiles[b].classification.partisan?1:4)
										let harm=min(entities.projectiles[b].damage,this.damage/mult)
										entities.projectiles[b].damage-=harm
										this.damage-=harm*mult
										if(entities.projectiles[b].damage<=0){
											entities.projectiles[b].defusonate()
										}
										if(this.damage<=0){
											this.active=false
										}
									}
								}
							}
						}
						if(this.aggro){
							if(this.goal==-1||this.goal>=entities.players.length||entities.players[this.goal].index!=this.goalIndex||entities.players[this.goal].life<=0||entities.players[this.goal].fade<=0||entities.players[this.goal].id==this.id){
								this.goal=-1
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].index==this.goalIndex&&entities.players[a].life>0&&entities.players[a].id!=this.id&&entities.players[a].fade>0){
										this.goal=a
									}
								}
								if(this.goal==-1){
									this.aggro=false
								}
							}
							if(this.goal>=0){
								let dir=atan2(entities.players[this.goal].position.x-this.position.x,entities.players[this.goal].position.y-this.position.y)
								let speed=(this.type==119||this.type==121||this.type==132||this.type==200?1:0.6)*2
								this.velocity.x+=lsin(dir)*speed
								this.velocity.y+=lcos(dir)*speed
							}
							this.velocity.x*=0.91
							this.velocity.y*=0.91
						}else{
							if(this.timer%5==0&&this.type!=184&&this.type!=200&&this.goal>=0&&this.goal<entities.players.length){
								let range=(this.type==137?constrain(this.timer/2,30,60):this.type==295?90:60)*(game.pvp?0.5:1)
								let minimum=range
								for(let a=0,la=entities.players.length;a<la;a++){
									if(
										entities.players[a].life>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1&&entities.players[a].id!=-1||entities.players[a].id==-1&&this.id!=-1||game.pvp&&this.id!=entities.players[a].id)
										&&!(!(this.type==132||this.type==137)&&dist(entities.players[this.goal].pointer.x,entities.players[this.goal].pointer.y,entities.players[a].position.x,entities.players[a].position.y)>25&&game.pvp)
									){
										minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
									}
								}
								if(minimum<range){
									for(let a=0,la=entities.players.length;a<la;a++){
										if(
											entities.players[a].life>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1&&entities.players[a].id!=-1||entities.players[a].id==-1&&this.id!=-1||game.pvp&&this.id!=entities.players[a].id)
											&&!(!(this.type==132||this.type==137)&&dist(entities.players[this.goal].pointer.x,entities.players[this.goal].pointer.y,entities.players[a].position.x,entities.players[a].position.y)>25&&game.pvp)
											&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)
										){
											this.aggro=true
											this.goal=a
											this.goalIndex=entities.players[this.goal].index
										}
									}
								}
							}
							if(this.goal==-1||this.goal>=entities.players.length||entities.players[this.goal].index!=this.index){
								this.goal=-1
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].index==this.index&&!entities.players[a].sidekick){
										this.goal=a
									}
								}
							}
							if(this.goal>=0){
								/*let dir=this.type==129||this.type==132||this.type==137?
								atan2(entities.players[this.goal].position.x+lsin((this.time+this.offset)*(this.type==119||this.type==121||this.type==132?this.speed:6))*this.orbit-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*(this.type==119||this.type==121?this.speed:6))*this.orbit-35-this.position.y):
								atan2(entities.players[this.goal].position.x+lsin(entities.players[this.goal].direction.main)*300+lsin((this.time+this.offset)*(this.type==119||this.type==121||this.type==132?this.speed:6))*this.orbit-this.position.x,entities.players[this.goal].position.y+lcos((this.time+this.offset)*(this.type==119||this.type==121||this.type==132?this.speed:6))*this.orbit-30-this.position.y)*/
								let dir=this.type==132||this.type==137?atan2(entities.players[this.goal].position.x+lsin(this.time*(this.type==119||this.type==121||this.type==132||this.type==200?this.speed:6)+this.offset)*this.orbit-this.position.x,entities.players[this.goal].position.y+lcos(this.time*(this.type==119||this.type==121?this.speed:6)+this.offset)*this.orbit-35-this.position.y):
								atan2(entities.players[this.goal].pointer.x+lsin(this.time*(this.type==119||this.type==121||this.type==132||this.type==200?this.speed:6)+this.offset)*this.orbit-this.position.x,entities.players[this.goal].pointer.y+lcos(this.time*(this.type==119||this.type==121||this.type==132?this.speed:6)+this.offset)*this.orbit-15-this.position.y)
								let speed=(this.type==119||this.type==121||this.type==132||this.type==200?1:this.type==295?0.3:0.6)
								this.velocity.x+=lsin(dir)*speed
								this.velocity.y+=lcos(dir)*speed
							}
							this.velocity.x*=0.95
							this.velocity.y*=0.95
						}
					}
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					if(this.type==122&&this.timer%60==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,114,0,this.id,this.base.damage,1800,this.crit,this.index))
						entities.projectiles[entities.projectiles.length-1].velocity.x=0
						entities.projectiles[entities.projectiles.length-1].velocity.y=0
					}
					if(this.type==123&&this.timer%10==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(this.velocity.x,-this.velocity.y)-165,this.id,this.base.damage,20,this.crit,this.index))
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(this.velocity.x,-this.velocity.y)+165,this.id,this.base.damage,20,this.crit,this.index))
					}
					if(this.type==128&&this.timer%10==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(this.velocity.x,-this.velocity.y),this.id,this.base.damage/2,30,this.crit,this.index))
					}
					if(this.type==129&&this.timer%30==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,68,atan2(this.velocity.x,-this.velocity.y),this.id,this.base.damage*0.8,300,this.crit,this.index))
					}
					if(this.type==171&&this.time==900&&this.active){
						this.active=false
						this.explode()
					}
					if(this.type==184&&this.timer%12==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(this.velocity.x,-this.velocity.y),this.id,this.base.damage/2,30,this.crit,this.index))
						if(this.timer%60==0){
							this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,114,180-atan2(this.velocity.x,-this.velocity.y),this.id,this.base.damage/2,30,this.crit,this.index))
						}
					}
					if(this.type==200&&this.timer%15==0&&this.active&&a==0&&entities.players[this.goal].pointer.hit){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[this.goal].pointer.x-this.position.x,this.position.y-entities.players[this.goal].pointer.y),this.id,this.base.damage,30,this.crit,this.index))
					}
				break
				case 120: case 177: case 178: case 179: case 180: case 182: case 183: case 210: case 227: case 271:
				case 318:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					if(this.type!=210){
						this.velocity.y+=0.1
					}
					this.direction+=this.spin
					if(this.type==271&&a==0&&this.visible>0){
						this.visible-=0.02
					}
					if(this.timer%(this.type==183?120:90)==0&&a==0&&this.active){
						switch(this.type){
							case 120:
								for(let a=0,la=2;a<la;a++){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,121,this.direction+a/la*360,this.id,this.base.damage/6,300,this.crit,this.index))
								}
							break
							case 177:
								for(let a=0,la=3;a<la;a++){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,119,this.direction+a/la*360,this.id,this.base.damage/6,300,this.crit,this.index))
									if(this.timer%180==0){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,114,this.direction+(a+0.5)/la*360,this.id,this.base.damage/2,300,this.crit,this.index))
									}
								}
							break
							case 178: case 179: case 182: case 183: case 271: case 318:
								for(let a=0,la=3;a<la;a++){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,119,this.direction+a/la*360,this.id,this.base.damage/6,300,this.crit,this.index))
								}
							break
							case 180:
								for(let a=0,la=2;a<la;a++){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,119,this.direction+a/la*360,this.id,this.base.damage/6,300,this.crit,this.index))
								}
							break
							case 210:
								for(let a=0,la=4;a<la;a++){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,132,this.direction+a/la*360,this.id,this.base.damage/6,240,this.crit,this.index))
								}
							break
							case 227:
								for(let a=0,la=3;a<la;a++){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,119,this.direction+a/la*360,this.id,this.base.damage/4,300,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,132,this.direction+(a+0.5)/la*360,this.id,this.base.damage/8,120,this.crit,this.index))
								}
							break
						}
					}
					if(this.type==318&&this.timer%30==0&&a==0&&this.active){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/4,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 126:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%10==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage/10,15,this.crit,this.index))
					}
				break
				case 133: case 148: case 149: case 230: case 242: case 262: case 320: case 539:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(a==0){
						this.speed+=this.base.speed*0.05
					}
					if(this.type==148&&a==0&&this.active){
						if(lsin(this.direction)>0){
							if(this.direction<0){
								this.direction+=360
							}else if(this.direction>360){
								this.direction-=360
							}
							this.direction=90*0.05+this.direction*0.95
						}else if(lsin(this.direction)<0){
							if(this.direction<0){
								this.direction+=360
							}else if(this.direction>360){
								this.direction-=360
							}
							this.direction=270*0.05+this.direction*0.95
						}
					}
				break
				case 145: case 315: case 515:
					if((this.type==315||this.type==515)&&this.timer%30==0&&a==0&&this.active){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									if(this.type==315){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage*0.4,30,this.crit,this.index))
									}else if(this.type==515){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage*0.5,30,this.crit,this.index))
									}
									a=la
								}
							}
						}
					}
					if(a==1){
						if(this.aggro){
							if(this.goal==-1||this.goal>=entities.players.length||entities.players[this.goal].index!=this.goalIndex||entities.players[this.goal].life<=0||entities.players[this.goal].fade<=0||entities.players[this.goal].id==this.id){
								this.goal=-1
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].index==this.goalIndex&&entities.players[a].life>0&&entities.players[a].id!=this.id&&entities.players[a].fade>0){
										this.goal=a
									}
								}
								if(this.goal==-1){
									this.aggro=false
								}
							}
							if(this.goal>=0){
								let dir=atan2(entities.players[this.goal].position.x-this.position.x,entities.players[this.goal].position.y-this.position.y)
								this.velocity.x+=lsin(dir)*2
								this.velocity.y+=lcos(dir)*2
							}
							this.velocity.x*=0.8
							this.velocity.y*=0.8
						}else{
							if(this.timer%5==0){
								let range=this.type==315||this.type==515?40:80
								let minimum=range
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
										minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
									}
								}
								if(minimum<range){
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
											this.aggro=true
											this.goal=a
											this.goalIndex=entities.players[this.goal].index
										}
									}
								}
							}
							if(this.goal==-1||this.goal>=entities.projectiles.length||entities.projectiles[this.goal].projectileIndex!=this.target){
								this.goal=-1
								for(let a=0,la=entities.projectiles.length;a<la;a++){
									if(entities.projectiles[a].projectileIndex==this.target){
										this.goal=a
									}
								}
								if(this.goal==-1){
									this.type=119
								}
							}
							if(this.goal>=0){
								let dir=atan2(entities.projectiles[this.goal].position.x+lsin(this.time*(this.type==515?10:6)+this.offset)*this.orbit-this.position.x,entities.projectiles[this.goal].position.y+lcos(this.time*(this.type==515?10:6)+this.offset)*this.orbit-this.position.y+(this.type==315?-40:this.type==515?-30:0))
								this.velocity.x+=lsin(dir)*(this.type==515?0.8:0.6)
								this.velocity.y+=lcos(dir)*(this.type==515?0.8:0.6)
							}
							let mult=this.type==515?0.8:0.95
							this.velocity.x*=mult
							this.velocity.y*=mult
						}
					}
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					if(this.type==122&&this.timer%60==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,114,0,this.id,this.base.damage,3600,this.crit,this.index))
						entities.projectiles[entities.projectiles.length-1].velocity.x=0
						entities.projectiles[entities.projectiles.length-1].velocity.y=0
					}
					if(this.type==123&&this.timer%6==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(this.velocity.x,-this.velocity.y)-165,this.id,this.base.damage/2,30,this.crit,this.index))
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(this.velocity.x,-this.velocity.y)+165,this.id,this.base.damage/2,30,this.crit,this.index))
					}
					if(this.type==128&&this.timer%10==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(this.velocity.x,-this.velocity.y),this.id,this.base.damage/2,30,this.crit,this.index))
					}
					if(this.type==129&&this.timer%30==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,68,atan2(this.velocity.x,-this.velocity.y),this.id,this.base.damage*0.8,300,this.crit,this.index))
					}
				break
				case 150:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(a==0&&this.speed>0){
						this.speed-=this.base.speed*0.025
						if(this.speed<0){
							this.speed=0
						}
					}
				break
				case 154:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%5==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.direction+this.time*5)*15,this.position.y-lcos(this.direction+this.time*5)*15,1,this.direction+this.time*5,this.id,this.base.damage/5,10,this.crit,this.index))
						this.addProjectile(new projectile(this.layer,this.position.x-lsin(this.direction+this.time*5)*15,this.position.y+lcos(this.direction+this.time*5)*15,1,this.direction+this.time*5+180,this.id,this.base.damage/5,10,this.crit,this.index))
					}
				break
				case 173:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%30==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
					}
				break
				case 174:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%20==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 163:
					if(a==0){
						if(this.goal>=entities.players.length||this.goal>=0&&entities.players[this.goal].index!=this.index){
							this.goal=-1
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].index==this.index&&!entities.players[a].sidekick){
									this.goal=a
								}
							}
						}
						let inputSet=this.id==0||((game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id)>game.gaming?[
							this.position.x>entities.players[this.goal].position.x+25,
							this.position.x<entities.players[this.goal].position.x-25,
							this.position.y>entities.players[this.goal].position.y+25,
							this.position.y<entities.players[this.goal].position.y-25
						]:inputs.keys[game.gaming==1?1:game.gaming==2&&this.id==1?2:this.id-1]
						if(inputSet[0]){
							this.velocity.x-=0.8
						}
						if(inputSet[1]){
							this.velocity.x+=0.8
						}
						if(inputSet[2]){
							this.velocity.y-=0.8
						}
						if(inputSet[3]){
							this.velocity.y+=0.8
						}
						this.velocity.x*=0.9
						this.velocity.y*=0.9
					}
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					switch(this.type){
						case 163:
							if(this.timer%15==0&&this.active&&a==0){
								let minimum=[450,450,450,450]
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
										let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
										let diff=(this.timer%360-dir+360)%360
										for(let b=0,lb=minimum.length;b<lb;b++){
											if(abs(diff-b*90)<75||abs(diff-b*90+360)<75||abs(diff-b*90-360)<75){
												minimum[b]=min(minimum[b],dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
											}
										}
									}
								}
								for(let b=0,lb=minimum.length;b<lb;b++){
									if(minimum[b]<450){
										for(let a=0,la=entities.players.length;a<la;a++){
											if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum[b]==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
												this.addProjectile(new projectile(this.layer,this.position.x+lsin(this.timer+b*90)*10,this.position.y-lcos(this.timer+b*90)*10,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/10,30,this.crit,this.index))
												a=la
											}
										}
									}
								}
							}
						break
					}
				break
				case 172:
					if(a==1){
						if(this.aggro){
							this.chase++
							if(this.chase>=300){
								this.goal=-1
								this.aggro=false
							}else if(this.goal==-1||this.goal>=entities.players.length||entities.players[this.goal].index!=this.goalIndex||entities.players[this.goal].life<=0||entities.players[this.goal].fade<=0||entities.players[this.goal].id==this.id){
								this.goal=-1
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].index==this.goalIndex&&entities.players[a].life>0&&entities.players[a].id!=this.id&&entities.players[a].fade>0){
										this.goal=a
									}
								}
								if(this.goal==-1){
									this.aggro=false
								}
							}
							if(this.goal>=0){
								let dir=atan2(entities.players[this.goal].position.x-this.position.x,entities.players[this.goal].position.y-this.position.y)
								//let speed=4
								let speed=3
								this.velocity.x+=lsin(dir)*speed
								this.velocity.y+=lcos(dir)*speed
							}
							this.velocity.x*=0.75
							this.velocity.y*=0.75
						}else{
							if(this.timer%5==0&&this.chase<=0){
								let range=120
								let minimum=range
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
										minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
									}
								}
								if(minimum<range){
									for(let a=0,la=entities.players.length;a<la;a++){
										if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
											this.aggro=true
											this.goal=a
											this.goalIndex=entities.players[this.goal].index
										}
									}
								}
							}
							if(this.goal==-1||this.goal>=entities.players.length||entities.players[this.goal].index!=this.index){
								this.goal=-1
								for(let a=0,la=entities.players.length;a<la;a++){
									if(entities.players[a].index==this.index&&!entities.players[a].sidekick){
										this.goal=a
									}
								}
							}
							if(this.goal>=0){
								let dir=atan2(entities.players[this.goal].position.x+lsin(this.time*15+this.offset)*this.orbit-this.position.x,entities.players[this.goal].position.y+lcos(this.time*15+this.offset)*this.orbit-35-this.position.y)
								let speed=2
								this.velocity.x+=lsin(dir)*speed
								this.velocity.y+=lcos(dir)*speed
								if(dist(this.position.x,this.position.y,entities.players[this.goal].position.x,entities.players[this.goal].position.y)<100&&this.chase>0){
									this.chase=0
								}
							}
							this.velocity.x*=0.85
							this.velocity.y*=0.85
						}
					}
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
				break
				case 185:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%15==0&&this.active&&a==0){
						if(this.timer%120==0){
							for(let a=0,la=3;a<la;a++){
								this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,114,this.direction+this.position.x+a/la*360,this.id,this.base.damage/6,1800,this.crit,this.index))
							}
						}
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/9,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 196:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%30==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
					}else if(this.timer%30==15&&a==0&&this.active){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/2,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 197:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%30==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x-lcos(this.direction)*2,this.position.y-lsin(this.direction)*2,1,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
						this.addProjectile(new projectile(this.layer,this.position.x+lcos(this.direction)*2,this.position.y+lsin(this.direction)*2,1,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
					}
				break
				case 198:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%40==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
					}
				break
				case 199:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%10==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
					}
				break
				case 213:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%15==0&&a==0&&this.active){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/3,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 222: case 223: case 287: case 288: case 319: case 371: case 374: case 424: case 449: case 479:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.fade>0.25){
						for(let b=0,lb=entities.projectiles.length;b<lb;b++){
							if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<15+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
								if(this.type==374&&this.time>5){
									if(entities.projectiles[b].type==374){
										/*this.defusonate()
										entities.projectiles[b].defusonate()*/
										let grab=[
											entities.projectiles[b].direction+180,
											entities.projectiles[b].id,
											entities.projectiles[b].index,
											entities.projectiles[b].subWeapon,
											entities.projectiles[b].base.time,
										]
										entities.projectiles[b].direction=this.direction+180
										this.direction=grab[0]

										entities.projectiles[b].id=this.id
										entities.projectiles[b].index=this.index
										entities.projectiles[b].subWeapon=this.subWeapon
										entities.projectiles[b].travel=0
										entities.projectiles[b].time=grab[4]
										if(entities.projectiles[b].crit==0){
											entities.projectiles[b].crit=0.6
											entities.projectiles[b].damage*=1.6
										}

										this.id=grab[1]
										this.index=grab[2]
										this.subWeapon=grab[3]
										this.travel=0
										this.time=entities.projectiles[b].base.time
										if(this.crit==0){
											this.crit=0.6
											this.damage*=1.6
										}
									}else{
										let sendDirection=lsin(this.direction)<0?-90:90
										if(entities.projectiles[b].hasOwnProperty("velocity")){
											/*entities.projectiles[b].velocity.x*=-1
											entities.projectiles[b].velocity.y*=-1*/
											let mag=sqrt(entities.projectiles[b].velocity.x**2+entities.projectiles[b].velocity.y**2)
											let dir=atan2(entities.projectiles[b].velocity.x,-entities.projectiles[b].velocity.y)
											dir=sendDirection*2-dir-180
											entities.projectiles[b].velocity.x=lsin(dir)*mag
											entities.projectiles[b].velocity.y=lcos(dir)*-mag
										}
										//entities.projectiles[b].direction+=180
										entities.projectiles[b].direction=sendDirection*2-entities.projectiles[b].direction-180
										entities.projectiles[b].id=this.id
										entities.projectiles[b].index=this.index
										entities.projectiles[b].subWeapon=this.subWeapon
										entities.projectiles[b].travel=0
										entities.projectiles[b].time=entities.projectiles[b].base.time
										if(entities.projectiles[b].crit==0){
											entities.projectiles[b].crit=0.6
											entities.projectiles[b].damage*=1.6
										}
										if(entities.projectiles[b].type==498||entities.projectiles[b].type==567){
											entities.projectiles[b].fail=true
											entities.projectiles[b].drop=true
										}
									}
								}else{
									entities.projectiles[b].defusonate()
								}
							}
						}
					}
				break
				case 224:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%15==0&&this.active&&a==0){
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)<300){
								let dir=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
								this.addProjectile(new projectile(this.layer,this.position.x-cos(dir)*2,this.position.y-sin(dir)*2,1,dir,this.id,this.base.damage/3,30,this.crit,this.index))
								this.addProjectile(new projectile(this.layer,this.position.x+cos(dir)*2,this.position.y+sin(dir)*2,1,dir,this.id,this.base.damage/3,30,this.crit,this.index))
							}
						}
					}
				break
				case 228:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.explosion>0){
						this.explosion-=0.1
					}
				break
				case 229:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(a==0){
						this.speed+=this.base.speed*0.05
						if(abs(this.direction+90)<0.1){
							this.direction=-90
						}else if(abs(this.direction-90)<0.1){
							this.direction=90
						}else if(this.direction>-180&&this.direction<-90||this.direction>0&&this.direction<90){
							this.direction+=0.1
						}else if(this.direction>-90&&this.direction<0||this.direction>90&&this.direction<180){
							this.direction-=0.1
						}
					}
				break
				case 234:
					this.position.x+=this.speed*lsin(this.direction)
					this.position.y-=this.speed*lcos(this.direction)
					if(this.timer%30==0&&a==0&&this.active){
						let minimum=[450,450]
						for(let a=0,la=entities.players.length;a<la;a++){
							if((entities.players[a].id!=this.id&&game.pvp||entities.players[a].id==0&&this.id!=0||entities.players[a].id!=0&&this.id==0)&&entities.players[a].life>0&&dist(entities.players[a].position.x,entities.players[a].position.y,this.position.x,this.position.y)<900){
								let distance=dist(entities.players[a].position.x,entities.players[a].position.y,this.position.x,this.position.y)
								if(entities.players[a].position.x<this.position.x){
									minimum[0]=min(minimum[0],distance)
								}else if(entities.players[a].position.x>this.position.x){
									minimum[1]=min(minimum[1],distance)
								}
							}
						}
						let fired=[false,false]
						for(let a=0,la=entities.players.length;a<la;a++){
							if((entities.players[a].id!=this.id&&game.pvp||entities.players[a].id==0&&this.id!=0||entities.players[a].id!=0&&this.id==0)&&entities.players[a].life>0){
								let distance=dist(entities.players[a].position.x,entities.players[a].position.y,this.position.x,this.position.y)
								if(!fired[0]&&distance==minimum[0]){
									this.addProjectile(new projectile(this.layer,this.position.x-6,this.position.y,1,atan2(entities.players[a].position.x-this.position.x+6,this.position.y-entities.players[a].position.y),this.id,this.base.damage/2,15,this.crit,this.index))
									fired[0]=true
								}
								if(!fired[1]&&distance==minimum[1]){
									this.addProjectile(new projectile(this.layer,this.position.x+6,this.position.y,1,atan2(entities.players[a].position.x-this.position.x-6,this.position.y-entities.players[a].position.y),this.id,this.base.damage/2,15,this.crit,this.index))
									fired[1]=true
								}
							}
						}
						if(!fired[0]){
							this.addProjectile(new projectile(this.layer,this.position.x-6,this.position.y,1,-90,this.id,this.base.damage/2,15,this.crit,this.index))
						}
						if(!fired[1]){
							this.addProjectile(new projectile(this.layer,this.position.x+6,this.position.y,1,90,this.id,this.base.damage/2,15,this.crit,this.index))
						}
					}
				break
				case 236: case 266:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					for(let b=0,lb=entities.projectiles.length;b<lb;b++){
						if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<22&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
							entities.projectiles[b].active=false
							if(entities.projectiles[b].rules.exploder){
								entities.projectiles[b].explode()
							}
						}
					}
				break
				case 253:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%10==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction-30,this.id,this.base.damage/2,15,this.crit,this.index))
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction+30,this.id,this.base.damage/2,15,this.crit,this.index))
					}
				break
				case 254:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%15==0&&a==0&&this.active){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/2,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 269:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%20==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,12,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
					}
				break
				case 274:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%45==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage*0.8,15,this.crit,this.index))
					}
				break
				case 278:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%10==0&&a==0&&this.active){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y),this.id,this.base.damage/4,30,this.crit,this.index))
									a=la
								}
							}
						}
					}
				break
				case 280:
					if(!this.active){
						this.speed*=0.9
					}
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					if(a==0){
						this.direction+=this.angularVelocity
						let id=(game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id
						let inputSet=this.id==0||id>game.gaming?[false,false]:inputs.keys[game.gaming==1?1:game.gaming==2&&this.id==1?2:id-1]
						if(inputSet[0]){
							this.angularVelocity-=0.2
						}
						if(inputSet[1]){
							this.angularVelocity+=0.2
						}
						this.angularVelocity*=0.95
					}
				break
				case 294:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%30==0&&a==0&&this.active){
						for(let a=0,la=3;a<la;a++){
							this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage/2,15,this.crit,this.index))
						}
					}
				break
				case 305:
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x/4
					this.position.y+=this.velocity.y/4
					this.velocity.y+=0.1
					if(this.timer%30==0&&this.active&&a==0){
						let minimum=300
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<300){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									for(let b=0,lb=10;b<lb;b++){
										this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)+random(-20,20),this.id,this.base.damage*0.4,60,this.crit,this.index))
									}
									a=la
								}
							}
						}
					}
				break
				case 307:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.active&&a==0&&(this.timer==10||this.timer==30||this.timer==50)){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,86,this.direction+10,this.id,this.base.damage,60,this.crit,this.index))
					}else if(this.active&&a==0&&(this.timer==20||this.timer==40||this.timer==60)){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,86,this.direction-10,this.id,this.base.damage,60,this.crit,this.index))
					}
				break
				case 309:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%30==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,86,this.direction,this.id,this.base.damage,300,this.crit,this.index))
					}
				break
				case 316:
					if(!this.active){
						this.speed*=0.9
					}
				    this.position.x+=this.speed*lsin(this.direction)*0.5
				    this.position.y-=this.speed*lcos(this.direction)*0.5
					if(a==0){
						this.direction+=this.angularVelocity
						let id=(game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id
						let inputSet=this.id==0||id>game.gaming?[false,false]:inputs.keys[game.gaming==1?1:game.gaming==2&&this.id==1?2:id-1]
						if(inputSet[0]){
							this.angularVelocity-=0.2
						}
						if(inputSet[1]){
							this.angularVelocity+=0.2
						}
						this.angularVelocity*=0.95
					}
					if(this.timer%10==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage/4,60,this.crit,this.index))
					}
				break
				case 333:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%45==0&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,334,this.direction,this.id,this.base.damage/2,360,this.crit,this.index))
					}
				break
				case 334:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					if(this.timer%45==15&&a==0&&this.active){
						this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,1,this.direction,this.id,this.base.damage,15,this.crit,this.index))
					}
				break
				case 352:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}
					if(a==0&&this.time>15&&this.active){
						let id=((game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id)
						let inputSet=this.id==0||id>game.gaming?[game.det[id]==0]:inputs.release[game.gaming==1?1:game.gaming==2&&id==1?2:id-1]
						if(inputSet[0]){
							this.active=false
							this.explode()
						}
					}
				break
				case 354: case 513:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					for(let b=0,lb=entities.projectiles.length;b<lb;b++){
						if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<12+entities.projectiles[b].width*0.4+entities.projectiles[b].height*0.4&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active&&this.fade>=0.25){
							entities.projectiles[b].defuse()
						}
					}
				break
				case 370: case 469:
					if(this.speed>0){
						this.position.x+=this.velocity.x
						this.position.y+=this.velocity.y
						this.direction=atan2(this.velocity.x,-this.velocity.y)
						if(a==0&&this.timer>10){
							this.velocity.y+=0.05
						}
					}
				break
				case 380:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					for(let b=0,lb=entities.projectiles.length;b<lb;b++){
						//if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<5+entities.projectiles[b].width*0.4+entities.projectiles[b].height*0.4&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
						if((
							dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<4+entities.projectiles[b].width*0.4+entities.projectiles[b].height*0.4||
							dist(this.position.x*0.5+this.previous.position.x*0.5,this.position.y*0.5+this.previous.position.y*0.5,entities.projectiles[b].position.x*0.5+entities.projectiles[b].previous.position.x*0.5,entities.projectiles[b].position.y*0.5+entities.projectiles[b].previous.position.y*0.5)<4+entities.projectiles[b].width*0.4+entities.projectiles[b].height*0.4
						)&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active&&this.fade>=0.25){
							entities.projectiles[b].defuse()
						}
					}
				break
				case 385:
				    this.position.x+=this.speed*lsin(this.direction)*(this.active?1:0.1)
				    this.position.y-=this.speed*lcos(this.direction)*(this.active?1:0.1)
					this.travel+=this.speed
					if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}
					if(this.fade<0.2&&!this.secondary){
						this.secondary=true
						this.explode()
					}
				break
				case 405:
					if(this.timer>900&&this.active&&this.id==0){
						this.active=false
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].id!=this.id&&!entities.players[a].fort){
								entities.players[a].DOT.damage=max(1,entities.players[a].DOT.damage)
								entities.players[a].DOT.active=max(300,entities.players[a].DOT.active+30)
								entities.players[b].DOT.inflictor=this
							}
						}
					}
				break
				case 427:
					if(a==0){
						if(this.timer%4==0&&this.active){
							this.shocks.push([random(0,360),random(0,360),1])
						}
						for(let a=0,la=this.shocks.length;a<la;a++){
							this.shocks[a][2]-=0.1
							if(this.shocks[a][2]<=0){
								this.shocks.splice(a,1)
								a--
								la--
							}
						}
						if(this.type==427&&a==0){
							this.scale=sin(this.time/this.base.time*180)*2
							this.width=this.maxWidth*this.scale
							this.height=this.maxHeight*this.scale
							for(let b=0,lb=entities.projectiles.length;b<lb;b++){
								if(inBoxBox(this,entities.projectiles[b])&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
									entities.projectiles[b].active=false
									if(entities.projectiles[b].rules.exploder){
										entities.projectiles[b].explode()
									}
								}
							}
						}
					}
				break
				case 444:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
				break
				case 452:
					this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}
					if(this.active){
						let id=((game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id)
						if(a==0&&id>game.gaming&&this.timer%2==0&&floor(random(0,1.5))==0){
							if(entities.players.some(player=>!this.onTeam(player)&&distPos(this,player)<100)){
								game.det[id]=2
							}
						}else if(a==1){
							//let inputSet=this.id==0||id>game.gaming?[game.det[id]==0]:inputs.release[game.gaming==1?1:game.gaming==2&&id==1?2:id-1]
							let inputSet=this.id==0||id>game.gaming?[game.det[id]>0]:[inputs.release[game.gaming==1?1:game.gaming==2&&id==1?2:id-1][0]||game.det[id]>0]
							if(inputSet[0]){
								this.det=5
							}
							if(this.det>0){
								this.active=false
								this.explode()
								this.det--
							}
						}
					}
				break	
				case 483:
					if(a==0){
						this.position.x+=this.speed*lsin(this.direction)
				    	this.position.y-=this.speed*lcos(this.direction)
						if(this.timer%4==0&&this.active){
							this.shocks.push([random(0,360),random(0,360),1])
						}
						for(let a=0,la=this.shocks.length;a<la;a++){
							this.shocks[a][2]-=0.1
							if(this.shocks[a][2]<=0){
								this.shocks.splice(a,1)
								a--
								la--
							}
						}
						if(this.type==483&&a==0){
							this.scale=sin(this.timer/this.base.time*90)*2
							this.width=this.maxWidth*this.scale
							this.height=this.maxHeight*this.scale
							for(let b=0,lb=entities.projectiles.length;b<lb;b++){
								if(inBoxBox(this,entities.projectiles[b])&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active){
									entities.projectiles[b].active=false
									if(entities.projectiles[b].rules.exploder){
										entities.projectiles[b].explode()
									}
								}
							}
						}
					}
				break
				case 489: case 535: case 548:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					/*if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}*/
					if(this.travel>360&&this.active){
						this.active=false
						this.explode()
						this.speed*=0.6
					}
				break
				case 494:
					if(!this.active){
						this.speed*=0.9
					}
				    this.velocity.x+=this.speed*lsin(this.direction)*0.04
				    this.velocity.y-=this.speed*lcos(this.direction)*0.04
					this.position.x+=this.velocity.x
					this.position.y+=this.velocity.y
					this.velocity.x*=0.95
					//this.velocity.x*=0.96
					this.velocity.y*=0.95
					//this.velocity.y*=0.96
					this.velocity.y+=0.05
					if(!this.active){
						this.velocity.x*=0.75
						this.velocity.y*=0.75
					}
					if(a==0){
						this.direction+=this.angularVelocity
						let inputSet=this.id==0||((game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id)>game.gaming?[false,false]:inputs.keys[game.gaming==1?1:game.gaming==2&&this.id==1?2:this.id-1]
						if(inputSet[0]){
							this.angularVelocity-=0.4
						}
						if(inputSet[1]){
							this.angularVelocity+=0.4
						}
						this.angularVelocity*=0.95
						//this.angularVelocity*=0.96
					}
				break
				case 498: case 510: case 567:
					if(this.active){
						for(let b=0,lb=entities.players.length;b<lb;b++){
							if(
								entities.players[b].effectiveId()>game.gaming&&
								//(entities.players[b].id!=this.id&&!(!game.pvp&&entities.players[b].id>0&&this.id>0))&&
								this.validExplodeTarget(entities.players[b])&&
								entities.players[b].rules.class&&(
									lsin(entities.players[b].direction.main)<0&&this.position.x<entities.players[b].position.x||
									lsin(entities.players[b].direction.main)>0&&this.position.x>entities.players[b].position.x
								)&&
								distPos(this,entities.players[b])<200
							){
								if(shotgun(entities.players[b].subWeaponAData.name)&&entities.players[b].subWeaponA.ammo>0){
									entities.players[b].manage[1]=true
								}else if(
									shotgun(entities.players[b].subWeaponBData.name)&&entities.players[b].subWeaponB.ammo>0/*||
									shotgun(entities.players[b].subWeaponCData.name)&&entities.players[b].subWeaponC.ammo>0*/
								){
									entities.players[b].swapSubWeapons()
									entities.players[b].manage[1]=true
								}
							}
						}
						for(let b=0,lb=entities.projectiles.length;b<lb;b++){
							if((
								dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35||
								dist(this.position.x,this.position.y,entities.projectiles[b].previous.position.x*0.5+entities.projectiles[b].position.x*0.5,entities.projectiles[b].previous.position.y*0.5+entities.projectiles[b].position.y*0.5)<this.width*0.35+this.height*0.35+entities.projectiles[b].width*0.35+entities.projectiles[b].height*0.35
							)&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active&&!entities.projectiles[b].rules.passer){
								this.active=false
								this.fail=true
							}
						}
					}
					if(a==0&&this.active){
						let speed=0.1
						if(this.drop){
							this.velocity.y+=0.25
							if(this.type==567){
								this.dropTimer++
							}
						}else if(this.id==0||((game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index+1:this.id)>game.gaming){
							if(this.goal==-1){
								this.goal=-1
								for(let a=0,la=entities.players.length;a<la;a++){
									if(!this.onTeam(entities.players[a])&&distPos(this,entities.players[a])<(this.type==567?400:200)&&entities.players[a].life>0){
										this.goal=entities.players[a]
									}
								}
								if(this.initialVelocity.x<0){
									this.velocity.x-=speed
								}else{
									this.velocity.x+=speed
								}
							}else{
								if(this.goal.life<=0||distPos(this,this.goal)>(this.type==567?500:250)){
									this.goal=-1
								}else{
									if(this.position.x>this.goal.position.x+25){
										this.velocity.x-=speed
									}
									if(this.position.x<this.goal.position.x-25){
										this.velocity.x+=speed
									}
									if(this.position.y>this.goal.position.y+25-(this.type==567&&this.ammo>0?200:0)){
										this.velocity.y-=speed
									}
									if(this.position.y<this.goal.position.y-25-(this.type==567&&this.ammo>0?200:0)){
										this.velocity.y+=speed
									}
									if(this.type==567){
										if(this.ammo<=0){
											this.drop=true
										}else if(this.reload>0){
											this.reload--
										}else if(abs(this.position.x-this.goal.position.x)<60&&this.ammo>0&&this.timer>15){
											this.reload=5
											this.ammo--
											//this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,568,0,this.id,this.base.damage*1.5,300,this.crit,this.index))
											this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,568,0,this.id,this.base.damage,300,this.crit,this.index))
										}
									}
								}
							}
						}else{
			                let core=(game.level==27||game.level==38||rules.teamMode)&&game.pvp?this.index:this.id-1
							let inputSet=inputs.keys[game.gaming==1?1:game.gaming==2&&core==0?2:core]
							let inputSetC=inputs.release[game.gaming==1?1:game.gaming==2&&core==0?2:core]
							if(inputSet[0]){
								this.velocity.x-=speed
							}
							if(inputSet[1]){
								this.velocity.x+=speed
							}
							if(inputSet[2]){
								this.velocity.y-=speed
							}
							if(inputSet[3]){
								if(this.pivot){
									this.velocity.y+=speed
								}
							}else{
								this.pivot=true
							}
							if(this.type==567){
								if(this.ammo<=0){
									this.drop=true
								}else if(this.reload>0){
									this.reload--
								}else if(inputSetC[0]&&this.ammo>0&&this.timer>15){
									this.reload=5
									this.ammo--
									//this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,568,0,this.id,this.base.damage*1.5,300,this.crit,this.index))
									this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,568,0,this.id,this.base.damage,300,this.crit,this.index))
								}
							}
						}
						//this.velocity.x*=0.95
						this.velocity.x*=0.98
						//this.velocity.y*=0.95
						this.velocity.y*=0.98
					}
					if(!this.active&&a==0){
						/*if(this.fail){
							this.velocity.x*=0.9
							this.velocity.y*=0.9
						}else{*/
							this.velocity.x*=0.75
							this.velocity.y*=0.75
						//}
					}
					if(a==2){
						this.midpoint.position.x=this.position.x
						this.midpoint.position.y=this.position.y
					}
					this.position.x+=this.velocity.x
					this.position.y+=this.velocity.y
				break
				case 502: case 504:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.id==0?750:1500)){
						this.active=false
					}
					for(let b=0,lb=entities.projectiles.length;b<lb;b++){
						if(dist(this.position.x,this.position.y,entities.projectiles[b].position.x,entities.projectiles[b].position.y)<4+entities.projectiles[b].width*0.4+entities.projectiles[b].height*0.4&&!this.onTeam(entities.projectiles[b])&&entities.projectiles[b].active&&this.fade>=0.25){
							entities.projectiles[b].defuse()
						}
					}
				break
				case 505:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)+this.lift
					this.travel+=this.speed
					if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}
					this.lift*=0.975
				break
				case 506:
				    this.position.x+=this.speed*lsin(this.direction)
				    this.position.y-=this.speed*lcos(this.direction)
					this.travel+=this.speed
					if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}
					if(this.timer<60){
						this.speed*=0.975
					}else if(this.timer==60){
						let minimum=600
						for(let a=0,la=entities.players.length;a<la;a++){
							if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)){
								minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y))
							}
						}
						if(minimum<600){
							for(let a=0,la=entities.players.length;a<la;a++){
								if(entities.players[a].life>0&&entities.players[a].fade>0&&((this.id==0?1:0)!=(entities.players[a].id==0?1:0)||this.id==-1||entities.players[a].id==-1||game.pvp&&this.id!=entities.players[a].id)&&minimum==dist(this.position.x,this.position.y,entities.players[a].position.x,entities.players[a].position.y)){
									this.direction=atan2(entities.players[a].position.x-this.position.x,this.position.y-entities.players[a].position.y)
									a=la
								}
							}
						}
						this.speed=5
					}
				break
				case 528: case 531: case 544:
				    this.position.x+=this.velocity.x
				    this.position.y+=this.velocity.y
					this.travel+=dist(0,0,this.velocity.x,this.velocity.y)
					if(this.travel>(this.rules.fast||this.type==336?4500:1500)&&this.type!=335){
						this.active=false
					}
					if(this.fade<0.2&&!this.secondary){
						this.secondary=true
						this.explode()
					}
					if(!this.active){
						this.velocity.y+=0.1
						this.direction+=this.velocity.x*5
					}
				break

				//mark
			}
        }
		if(this.stun>0){
			this.stun--
		}else if(
			this.active&&this.rules.hitter&&
			//!((this.type==4||this.type==14||this.type==39||this.type==50||this.type==57||this.type==88||this.type==94||this.type==167||this.type==175||this.type==186||this.type==407||this.type==421)&&this.timer<5&&this.id==0)&&
			!(this.rules.fast&&this.timer<5&&this.id==0)&&
			!(this.type==65&&this.id==-1&&this.timer<5)&&
			!((this.type==98||this.type==450)&&this.timer<15)&&
			!((this.type==100||this.type==539)&&this.timer<3)&&
			//!((this.type==113||this.type==114||this.type==115||this.type==116||this.type==117||this.type==146||this.type==181||this.type==201||this.type==209||this.type==216||this.type==220||this.type==243||this.type==245||this.type==246||this.type==247||this.type==263||this.type==304||this.type==314||this.type==323)&&this.timer<150)
			!(this.rules.trap&&this.timer<150)
		){
			let bound=this.rules.fast||this.type==467?100:50
			let targets=[]
			for(let b=0,lb=entities.players.length;b<lb;b++){
				//if(inBoxBox(this,entities.players[b])&&(((this.id==0?1:0)!=(entities.players[b].id==0?1:0)||entities.players[b].id==-1&&this.id!=-1||this.id==-1&&entities.players[b].id!=-1||game.pvp&&this.id!=entities.players[b].id)||(this.type==9||this.type==10||this.type==11||this.type==38||this.type==63||this.type==72||this.type==82||this.type==155||this.type==194||this.type==216&&entities.players[b].life<entities.players[b].base.life*2||this.type==273||this.type==339&&entities.players[b].construct&&entities.players[b].id==this.id||this.type==345||this.type==350||this.type==357&&entities.players[b].life<=entities.players[b].base.life*1.25||this.type==364)&&(!entities.players[b].playerData.name.includes('Medic')||entities.players[b].id!=0))&&
				if(
					inBoxBox(this,{position:entities.players[b].position,width:entities.players[b].width+bound/*50*/,height:entities.players[b].height+bound/*50*/})&&(
						intersect(this.position,this.previous.position,
							{x:entities.players[b].position.x-entities.players[b].width*0.5-this.width*0.5,y:entities.players[b].position.y-entities.players[b].height*0.5-this.height*0.5},
							{x:entities.players[b].position.x+entities.players[b].width*0.5+this.width*0.5,y:entities.players[b].position.y-entities.players[b].height*0.5-this.height*0.5}
						)||intersect(this.position,this.previous.position,
							{x:entities.players[b].position.x-entities.players[b].width*0.5-this.width*0.5,y:entities.players[b].position.y+entities.players[b].height*0.5+this.height*0.5},
							{x:entities.players[b].position.x+entities.players[b].width*0.5+this.width*0.5,y:entities.players[b].position.y+entities.players[b].height*0.5+this.height*0.5}
						)||intersect(this.position,this.previous.position,
							{x:entities.players[b].position.x-entities.players[b].width*0.5-this.width*0.5,y:entities.players[b].position.y-entities.players[b].height*0.5-this.height*0.5},
							{x:entities.players[b].position.x-entities.players[b].width*0.5-this.width*0.5,y:entities.players[b].position.y+entities.players[b].height*0.5+this.height*0.5}
						)||intersect(this.position,this.previous.position,
							{x:entities.players[b].position.x+entities.players[b].width*0.5+this.width*0.5,y:entities.players[b].position.y-entities.players[b].height*0.5-this.height*0.5},
							{x:entities.players[b].position.x+entities.players[b].width*0.5+this.width*0.5,y:entities.players[b].position.y+entities.players[b].height*0.5+this.height*0.5}
						)||intersect(this.position,this.previous.position,
							{x:entities.players[b].position.x-entities.players[b].width*0.5-this.width*0.5,y:entities.players[b].position.y},
							{x:entities.players[b].position.x+entities.players[b].width*0.5+this.width*0.5,y:entities.players[b].position.y}
						)||intersect(this.position,this.previous.position,
							{x:entities.players[b].position.x,y:entities.players[b].position.y-entities.players[b].height*0.5-this.height*0.5},
							{x:entities.players[b].position.x,y:entities.players[b].position.y+entities.players[b].height*0.5+this.height*0.5}
						)||inBoxBox(this,entities.players[b])
					)&&this.canHit(entities.players[b])
					//!((this.type==5||this.type==65)&&this.id==-1&&this.timer<15&&entities.players[b].id>0)&&
				){
					targets.push(entities.players[b])
				}
			}
			if(targets.length>0){
				//let target=targets.length==1?targets[0]:targets.sort((a,b)=>distPos(this.previous,a)-distPos(this.previous,b))[0]
				//this.hitPlayer(target)
				targets.sort((a,b)=>distPos(this.previous,a)-distPos(this.previous,b))
				for(let a=0,la=targets.length;a<la;a++){
					this.hitPlayer(targets[a])
					if(!this.active){
						break
					}
				}
			}
		}
		switch(this.type){
			case 398:
				this.width/=36
				this.height/=36
			break
		}
		if((this.classification.drone||this.type==499||this.type==542)&&this.timer%(this.type==542?5:30)==0){
			let rad=this.type==404?5:10
			if(
				this.check.length>=4&&
				dist(this.position.x,this.position.y,this.check[this.check.length-1][0],this.check[this.check.length-1][1])<rad&&
				dist(this.position.x,this.position.y,this.check[this.check.length-2][0],this.check[this.check.length-2][1])<rad&&
				dist(this.position.x,this.position.y,this.check[this.check.length-3][0],this.check[this.check.length-3][1])<rad&&
				dist(this.position.x,this.position.y,this.check[this.check.length-4][0],this.check[this.check.length-4][1])<rad
			){
				this.active=false
			}
			this.check.push([this.position.x,this.position.y])
		}
		if(this.time>0){
			this.time--
        }else{
			if(this.active){
				if(this.type==178||this.type==389||this.type==413||this.type==490||this.type==495||this.type==500||this.type==501||this.type==525||this.type==527||this.type==536){
					this.explode()
				}else if(this.type==414){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=max(entities.players[d].life-this.damage*0.25)
						}
					}
				}else if(this.type==416||this.type==468||this.type==472||this.type==498||this.type==510||this.type==567||this.rules.stickybomb){
					this.fail=true
				}else if(this.type==541){
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,481,this.direction,this.id,this.base.damage,600,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].objective=-1
				}
			}
			if(this.type==496){
				this.explode()
			}
			this.active=false
		}
    }
	canHit(target){
		return (
			/*(
				(this.id==0?1:0)!=(target.id==0?1:0)||
				target.id==-1&&this.id!=-1||
				this.id==-1&&target.id!=-1||
				game.pvp&&this.id!=target.id
			)*/
			(this.id<=0?this.id:game.traitor&&this.id-1==game.traitorKey?0:game.pvp?this.id:1)!=
			(target.id<=0?target.id:game.traitor&&target.id-1==game.traitorKey&&!target.fort?0:game.pvp?target.id:1)||
			(
				this.rules.medTarget
				||this.type==216&&target.life<target.base.life*2
				||(this.type==339||this.type==369||this.type==455)&&target.construct&&target.id==this.id
				||this.type==357&&target.life<=target.base.life*1.25
			)&&(!target.playerData.name.includes('Medic')||target.id!=0)&&!target.fort&&this.index!=target.index
		)&&
		!(target.playerData.name=='PlayerSpyC6'&&target.fade<=0.5)&&
		!(target.playerData.name=='PlayerSpyW'&&target.subWeaponCType==1007&&target.fade<=0.5)&&
		!(this.id==-1&&(this.type==60||this.type==73)&&this.timer<12&&target.id>0)&&
		//!(this.rules.hitmed&&(this.index==target.index||target.fort&&(!game.pvp&&target.id>0&&this.id>0||game.pvp&&target.id>0&&target.id==this.id)))&&
		!(this.rules.hitstack&&this.hit.includes(target.index))&&
		!((this.type==258||this.type==549)&&target.fort&&this.index==-1)&&
		!(this.type==434&&this.onTeam(target)&&target.construct)&&
		target.life>0&&this.active&&
		(this.fade>0.5||this.forceDisplay)
	}
	hitPlayer(target){
		/*if(this.classification.drone&&target.id>0&&game.pvp&&this.type!=138){
			this.damage*=0.6
		}*/
		if(this.travel>750&&!this.rules.fast&&this.type!=336){
			this.damage*=constrain(1.8-this.travel/750*0.8,0.2,1)
		}
		if(this.rules.multiHit){
			this.hit.push(target.index)
			if(this.type==92||this.type==306){
				let minimum=300
				for(let c=0,lc=entities.players.length;c<lc;c++){
					if(entities.players[c].life>0&&((this.id==0?1:0)!=(entities.players[c].id==0?1:0)||this.id==-1||game.pvp&&this.id!=entities.players[c].id)&&!this.hit.includes(entities.players[c].index)){
						minimum=min(minimum,dist(this.position.x,this.position.y,entities.players[c].position.x,entities.players[c].position.y))
					}
				}
				if(minimum<300){
					for(let c=0,lc=entities.players.length;c<lc;c++){
						if(entities.players[c].life>0&&((this.id==0?1:0)!=(entities.players[c].id==0?1:0)||this.id==-1||game.pvp&&this.id!=entities.players[c].id)&&minimum==dist(this.position.x,this.position.y,entities.players[c].position.x,entities.players[c].position.y)&&!this.hit.includes(entities.players[c].index)){
							this.direction=atan2(entities.players[c].position.x-this.position.x,this.position.y-entities.players[c].position.y)
							c=lc
						}
					}
				}
				this.speed=this.base.speed
			}
			if(
				(this.type==192||this.type==203||this.type==207||this.type==420)&&this.hit.length>=3||
				this.type==306&&this.hit.length>=2
			){
				this.active=false
			}
		}else if(this.type==179){
			this.time-=180
			if(this.time<=0){
				this.active=false
			}
			let dir=atan2(this.position.x-target.position.x,this.position.y-target.position.y)
			this.velocity.x=sin(dir)*6
			this.velocity.y=cos(dir)*6
			target.velocity.x-=sin(dir)*6
			target.velocity.y-=cos(dir)*6
		}else if(this.type==226){
			this.time-=60
			if(this.time<=0){
				this.active=false
			}
			let dir=atan2(this.position.x-target.position.x,this.position.y-target.position.y)
			let vec=sqrt(this.velocity.x**2+this.velocity.y**2)
			this.velocity.x=sin(dir)*vec
			this.velocity.y=cos(dir)*vec
			target.velocity.x-=sin(dir)*vec
			target.velocity.y-=cos(dir)*vec
		}else if(this.type==389||this.type==527){
			let dir=atan2(this.position.x-target.position.x,this.position.y-target.position.y)
			let vec=sqrt(this.velocity.x**2+this.velocity.y**2)
			this.velocity.x=sin(dir)*vec
			this.velocity.y=cos(dir)*vec
			target.velocity.x-=sin(dir)*vec
			target.velocity.y-=cos(dir)*vec
		}else if(this.type==404){
			let dir=atan2(this.position.x-target.position.x,this.position.y-target.position.y)
			let vec=sqrt(this.velocity.x**2+this.velocity.y**2)
			this.velocity.x=sin(dir)*vec
			this.velocity.y=cos(dir)*vec
			target.velocity.x-=sin(dir)*vec
			target.velocity.y-=cos(dir)*vec
			this.position.x+=this.velocity.x
			this.position.y+=this.velocity.y
			this.bumpTime=5
		}else if(this.type==402){
			this.hitting=20
		}else if(this.type==451||this.type==476||this.type==511){
			this.hit.push(target.index)
			this.active=false
		}else if(this.type==479&&this.onTeam(target)){
			/*target.vulnerableTime=0
			target.stunTime=0
			target.stuckTime=0
			target.confuseTime=0
			target.gasTime=0
			target.enigmaTime=0
			target.blindTime=0
			target.dizzyTime=0
			target.DOT.active=0*/
			target.clean()
			return
		}else if(this.rules.destroyAfter){
			this.active=false
		}
		if(this.id==-1&&(target.id>0||target.fort)&&!target.construct&&this.type==6){
			this.damage*=target.fort?0.1:0.25
		}
		if(this.rocket){
			this.speed=0
		}
		let base=target.life
		switch(this.type){
			//case 9: case 155: case 216: case 439: case 449: case 463: case 464: case 497: case 529:
			case 9: case 155: case 216: case 439: case 449: case 497:
				if(this.onTeam(target)||this.index==target.index&&this.type==216){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 10:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*3*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 11:
				if(this.onTeam(target)){
					target.life=target.base.life
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 38:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
					target.critBuff=max(480,target.critBuff)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 63:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
					target.defendBuff=max(480,target.defendBuff)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 82:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
					/*target.stunTime=0
					target.stuckTime=0
					target.vulnerableTime=0
					target.confuseTime=0
					target.dizzyTime=0
					target.DOT.active=0*/
					target.clean()
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 194: case 398:
				if(this.onTeam(target)||this.index==target.index){
					if(!target.fort){
						target.life=min(target.life+this.damage*(min(2,target.base.life/125))*(this.index==target.index?0.1:1),max(target.life,target.base.life*2))
					}
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 418:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*3))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 6: case 15: case 33: case 74: case 75: case 81: case 276: case 386:
				target.takeDamage(this.damage*(target.base.life>=1000&&!(target.fort&&target.id>0&&!game.pvp)?2:target.base.life>=500&&!(target.fort&&target.id>0&&!game.pvp)?1.5:1))
				if(this.type==75){
					this.explode()
				}
				if(target.chillTime>0){
					target.chillTime=0
				}
			break
			case 72:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(target.base.life/100),max(target.life,target.base.life*2))
					target.jump.double=1
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 131:
				target.takeDamage(this.damage*(1+8*this.timer/this.base.time))
			break
			case 273:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*5))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 339:
				if(target.construct&&target.id==this.id){
					//target.life=min(target.life+this.damage,max(target.life,target.base.life*2))
					target.life=min(target.life+this.damage,max(target.life,target.base.life))
					//target.defendBuff=max(target.defendBuff,120)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 345:
				if(this.onTeam(target)){
					//target.life=min(target.life+this.damage*(min(2,target.base.life/125))*0.8,max(target.life,target.base.life*1.5))
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*1.5))
					target.critBuff=max(target.critBuff,120)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 350:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
					target.speedBuff=max(target.defendBuff,480)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 357:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125))*1.4,max(target.life,target.base.life*1.5))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 364:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125))*0.9,max(target.life,target.base.life*1.75))
					target.weapon.cooldown=max(target.weapon.cooldown-60,0)
					target.subWeaponA.cooldown=max(target.subWeaponA.cooldown-60,0)
					target.weapon.reload=max(target.weapon.reload-60,0)
					target.subWeaponA.reload=max(target.subWeaponA.reload-60,0)
				}else{
					target.takeDamage(this.damage)
					if(!target.fort){
						target.confuseTime=max(target.confuseTime,60)
					}
				}
			break
			case 369:
				if(target.construct&&target.id==this.id){
					//target.life=min(target.life+this.damage*0.25,max(target.life,target.base.life*2))
					target.life=min(target.life+this.damage*0.25,max(target.life,target.base.life))
				}else{
					target.takeDamage(this.damage*(target.life>=1000&&!(target.fort&&target.id>0&&!game.pvp)?1.5:target.life>=500&&!(target.fort&&target.id>0&&!game.pvp)?1.25:1))
				}
			break
			case 388:
				target.takeDamage(this.damage*(target.life>=1000&&!(target.fort&&target.id>0&&!game.pvp)?2:target.life>=500&&!(target.fort&&target.id>0&&!game.pvp)?1.5:1))
			break
			case 434:
				if(this.onTeam(target)&&!target.construct||this.index==target.index&&this.type==216){
					target.life=min(target.life+this.damage*0.5*(min(2,target.base.life/125)),max(target.life,target.base.life))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 436:
				if(this.onTeam(target)){
					//target.life=min(target.life+this.damage*(min(2,target.base.life/125))*0.9,max(target.life,target.base.life*1.75))
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*1.5))
					target.hasteBuff=max(target.hasteBuff,120)
				}else{
					target.takeDamage(this.damage)
					target.confuseTime=max(target.confuseTime,120)
				}
			break
			case 111: case 134: case 182: case 373: case 437:
				if(target.id>0){
					target.takeDamage(this.damage*0.2)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 138:
				target.takeDamage(this.damage/30)
			break
			case 149:
				target.takeDamage(this.damage*this.speed/this.base.speed)
			break
			case 215:
				target.gasTime=max(7200,target.gasTime+300)
				target.gasser=this.index
			break
			case 89: case 103: case 193: case 194: case 195: case 270: case 297: case 310: case 330:
				if(target.fort&&!target.auto){
					target.takeDamage(this.damage*0.2)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 304:
				let saveLife=target.life
				target.takeDamage(this.damage)
				this.damage-=saveLife
				if(this.damage<=0){
					this.active=false
				}
			break
			case 325:
				if(target.playerData.name.includes('Hyper')){
					target.life=0
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 337:
				target.gasTime=max(1200,target.gasTime+120)
				target.gasser=this.index
			break
			case 341: case 343: case 354: case 380: case 451: case 476: case 511:
				target.takeDamage(this.damage*max(1,1.2-this.timer*0.025))
			break
			case 355:
				target.takeDamage(this.damage*(target.playerData.name.includes('Tank')?2:1),1)
			break
			case 366:
				target.takeDamage(this.damage*(1+this.travel/this.speed/10))
			break
			case 381:
				target.takeDamage(this.damage*max(1,1.3-this.timer*0.0375))
			break
			case 396:
				if(((this.id==0?1:0)==(target.id==0?1:0)&&!game.pvp&&this.id!=-1&&target.id!=-1||this.id==target.id&&this.index!=target.index||this.id==target.id&&this.type==216)){
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
				}else{
					let startLife=target.life
					target.takeDamage(this.damage)
					if(target.life<startLife){
						for(let d=0,ld=entities.players.length;d<ld;d++){
							if(entities.players[d].index==this.index){
								entities.players[d].life=max(entities.players[d].life,min(entities.players[d].life+(startLife-target.life)*0.5,entities.players[d].base.life*2))
							}
						}
					}
				}
			break
			case 398:
				if(target.fort&&!target.auto){
					target.takeDamage(this.damage*0.4)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 404:
				if(this.attack!=0&&this.attackTimer>10){
					//target.takeDamage(this.damage*6)
					target.takeDamage(this.damage*8)
					//target.dizzyTime=max(target.dizzyTime,300)
					this.attack=0
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 409:
				if(((this.id==0?1:0)==(target.id==0?1:0)&&!game.pvp&&this.id!=-1&&target.id!=-1||this.id==target.id&&this.index!=target.index||this.id==target.id&&this.type==216)){
					target.life=min(target.life+this.damage*this.travel/400*(min(2,target.base.life/125)),max(target.life,target.base.life*2))
				}else{
					target.takeDamage(this.damage*this.travel/400)
				}
			break
			case 411: case 517:
				target.takeDamage(this.damage*max(1,1.3-this.timer*0.0375))
			break
			case 414:
				target.takeDamage(this.damage*max(1,1.25-this.timer*0.025))
			break
			case 419:
				if(target.fort){
					target.takeDamage(this.damage)
				}else{
					let preLife=target.life
					target.takeDamage(this.damage)
					if(target.life<preLife&&!target.fort){
						for(let d=0,ld=entities.players.length;d<ld;d++){
							if(entities.players[d].index==this.index){
								entities.players[d].life=min(entities.players[d].life+min(entities.players[d].base.life,preLife-max(0,target.life)),max(entities.players[d].life,entities.players[d].base.life*2))
							}
						}
					}
				}
			break
			case 433: case 481:
				target.takeDamage(this.damage*(target.defendBuff>0?2:1))
			break
			case 456:
				if(this.onTeam(target)){
					if(target.rules.class){
						target.subWeaponA.uses=min(target.subWeaponAData.uses*game.ammoMult,target.subWeaponA.uses+(target.subWeaponAData.uses*game.ammoMult>=10&&target.subWeaponAData.uses*game.ammoMult<40?1:floor(target.subWeaponAData.uses*game.ammoMult/40)))
					}else{
						target.weapon.uses=min(target.weaponData.uses*game.ammoMult,target.weapon.uses+(target.weaponData.uses*game.ammoMult>=10&&target.weaponData.uses*game.ammoMult<40?1:floor(target.weaponData.uses*game.ammoMult/40)))
					}
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 459:
				target.takeDamage(this.damage*((lsin(this.direction)>0?1:0)==(lsin(target.direction.main)>0?1:0)?3:1))
			break
			case 463: case 464: case 529: case 558:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage,max(target.life,target.base.life*2))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 499:
				target.takeDamage(this.damage*(target.fort?0.5:1))
			break
			case 503:
				target.takeDamage(this.damage*max(1,1.1-this.timer*0.0125))
			break
			case 513:
				if(target.playerData.name.includes('Hyper')||target.rules.spyLineFull&&target.fade<1){
					target.life=0
					this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,514,random(0,360),this.id,this.base.damage,3600,this.crit,this.index))
					entities.projectiles[entities.projectiles.length-1].velocity.x*=0.5
					entities.projectiles[entities.projectiles.length-1].velocity.y*=0.5
					/*let turn313=floor(random(0,72))
					for(let b=0,lb=7;b<lb;b++){
						this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,209,this.direction+b*72+turn313,this.id,this.base.damage*0.5,600,this.crit,this.index))
						entities.projectiles[entities.projectiles.length-1].velocity.x*=0.5
						entities.projectiles[entities.projectiles.length-1].velocity.y*=0.5
					}*/
					let turn513=floor(random(0,72))
					for(let b=0,lb=7;b<lb;b++){
						this.addProjectile(new projectile(this.layer,this.previous.position.x,this.previous.position.y,34,this.direction+b*72+turn513,this.id,this.base.damage*0.5,600,this.crit,this.index))
						entities.projectiles[entities.projectiles.length-1].velocity.x*=0.8
						entities.projectiles[entities.projectiles.length-1].velocity.y*=0.8
					}
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 557:
				if(this.onTeam(target)){
					//target.life=min(target.life+this.damage*(min(2,target.base.life/125))*0.9,max(target.life,target.base.life*1.75))
					target.life=min(target.life+this.damage*(min(2,target.base.life/125)),max(target.life,target.base.life*1.5))
				}else{
					target.takeDamage(this.damage)
					if(target.life<=0&&!target.fort&&!target.auto&&!target.construct){
 						entities.walls[1].push(new wall(graphics.main,target.position.x,target.position.y+target.height/2-game.tileset[1]*0.5,game.tileset[1]*0.6,game.tileset[1]*0.6,63))
						entities.walls[1][entities.walls[1].length-1].formBoundary()
						entities.walls[1][entities.walls[1].length-1].checkRedundancy()
						entities.walls[1][entities.walls[1].length-1].checkOverlay()
						entities.walls[1][entities.walls[1].length-1].set()
						entities.walls[1][entities.walls[1].length-1].checkGap()
						entities.walls[1][entities.walls[1].length-1].checkBar()
						entities.walls[1][entities.walls[1].length-1].formBounder()
					}
				}
			break
			case 559:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage,max(target.life,target.base.life*1.5))
					target.critBuff=max(target.critBuff,120)
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 560:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage,max(target.life,target.base.life*2))
				}else{
					let startLife=target.life
					target.takeDamage(this.damage)
					if(target.life<startLife){
						for(let d=0,ld=entities.players.length;d<ld;d++){
							if(entities.players[d].index==this.index){
								entities.players[d].life=max(entities.players[d].life,min(entities.players[d].life+(startLife-target.life)*0.5,entities.players[d].base.life*2))
							}
						}
					}
				}
			break
			case 561:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage*0.8,max(target.life,target.base.life*3))
				}else{
					target.takeDamage(this.damage)
				}
			break
			case 562:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage,max(target.life,target.base.life*2))
				}else{
					target.takeDamage(this.damage)
					if(target.life<=0&&!target.fort&&!target.auto&&!target.construct){
 						entities.walls[1].push(new wall(graphics.main,target.position.x,target.position.y+target.height/2-game.tileset[1]*0.5,game.tileset[1]*0.6,game.tileset[1]*0.6,63))
						entities.walls[1][entities.walls[1].length-1].formBoundary()
						entities.walls[1][entities.walls[1].length-1].checkRedundancy()
						entities.walls[1][entities.walls[1].length-1].checkOverlay()
						entities.walls[1][entities.walls[1].length-1].set()
						entities.walls[1][entities.walls[1].length-1].checkGap()
						entities.walls[1][entities.walls[1].length-1].checkBar()
						entities.walls[1][entities.walls[1].length-1].formBounder()
					}
				}
			break
			case 563:
				if(this.onTeam(target)){
					target.life=min(target.life+this.damage,max(target.life,target.base.life*1.5))
					target.speedBuff=max(target.speedBuff,120)
				}else{
					target.takeDamage(this.damage)
				}
			break
			/*case 511:
				let startLife=target.life
				target.takeDamage(this.damage*max(1,1.2-this.timer*0.025))
				if(target.life<startLife&&!target.fort){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=max(entities.players[d].life,min(entities.players[d].life+(startLife-target.life)*0.25,entities.players[d].base.life))
							//entities.players[d].life=max(entities.players[d].life,min(entities.players[d].life+(startLife-target.life)*0.5,entities.players[d].base.life))
						}
					}
				}
			break*/
			default:
				if(this.rules.exploder&&this.type!=389&&this.type!=527){
					if(this.rules.fast||this.speed>=10||this.rules.hitRocket){
						if(intersect(this.position,this.previous.position,
							{x:target.position.x-target.width*0.5-this.width*0.5,y:target.position.y-target.height*0.5-this.height*0.5},
							{x:target.position.x+target.width*0.5+this.width*0.5,y:target.position.y-target.height*0.5-this.height*0.5}
						)&&this.position.y>target.position.y-target.height*0.5){
							this.position.y=target.position.y-target.height*0.5
						}
						if(intersect(this.position,this.previous.position,
							{x:target.position.x-target.width*0.5-this.width*0.5,y:target.position.y+target.height*0.5+this.height*0.5},
							{x:target.position.x+target.width*0.5+this.width*0.5,y:target.position.y+target.height*0.5+this.height*0.5}
						)&&this.position.y<target.position.y+target.height*0.5){
							this.position.y=target.position.y+target.height*0.5
						}
						if(intersect(this.position,this.previous.position,
							{x:target.position.x-target.width*0.5-this.width*0.5,y:target.position.y-target.height*0.5-this.height*0.5},
							{x:target.position.x-target.width*0.5-this.width*0.5,y:target.position.y+target.height*0.5+this.height*0.5}
						)&&this.position.x>target.position.x-target.width*0.5){
							this.position.x=target.position.x-target.width*0.5
						}
						if(intersect(this.position,this.previous.position,
							{x:target.position.x+target.width*0.5+this.width*0.5,y:target.position.y-target.height*0.5-this.height*0.5},
							{x:target.position.x+target.width*0.5+this.width*0.5,y:target.position.y+target.height*0.5+this.height*0.5}
						)&&this.position.x<target.position.x+target.width*0.5){
							this.position.x=target.position.x+target.width*0.5
						}
					}
					this.direct=target
					if(this.rules.explodeHit){
						target.takeDamage(this.damage)
					}else if(this.type==48){
						this.speed=0
					}else if(this.type==344||this.type==493||this.type==518||this.type==569){
						target.takeDamage(this.damage*0.5)
					//}else if(this.type==474||this.type==493){
					}else if(this.type==474){
						//this said 477 at some point but that was invalid, idk what it was originally meant for
						target.takeDamage(this.damage*0.25)
					}else if(this.type==516||this.type==523){
						//target.takeDamage(this.damage*0.2)
						target.takeDamage(this.damage*0.2*constrain(1.1-this.timer/this.base.time*8,0.6,1))
					}else if(this.type==528||this.type==531||this.type==544){
						this.velocity.x*=0.5
						this.velocity.y*=0.5
					}
					this.explode()
					this.direct=-1
				}else if(this.rules.fast&&this.type!=409/*||this.type==342*/||this.type==428||this.type==429){
					target.takeDamage(this.damage*min(1,0.5+this.timer*0.125))
					//snipers do less at close range lol
					//and miniguns too apparently, though that's now discontinued
				}else{
					target.takeDamage(this.damage)
				}
			break
		}
		if(target.life>base&&this.type!=378&&this.type!=521&&this.type!=565){
			for(let d=0,ld=entities.players.length;d<ld;d++){
				if(entities.players[d].index==this.index){
					//entities.players[d].stats.damage+=(target.life-base)*0.25
					let amount=target.life-base
					entities.players[d].stats.healing+=amount
					entities.players[d].stats.lifeHealing+=amount
					entities.players[d].stats.subHealing[this.subWeapon]+=amount
				}
			}
		}
		let dir
		let vec
		switch(this.type){
			case 13:
				/*target.weapon.cooldown=min(target.weaponData.cooldown+15,target.weapon.cooldown+15)
				target.subWeaponA.cooldown=min(target.subWeaponAData.cooldown+15,target.subWeaponA.cooldown+15)*/
				target.weapon.cooldown=max(15,target.weapon.cooldown)
				target.subWeaponA.cooldown=max(15,target.subWeaponA.cooldown)
			break
			case 36: case 249: case 504:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index){
						entities.players[d].critBuff=max(300,entities.players[d].critBuff)
					}
				}
			break
			case 188:
				/*target.weapon.cooldown=min(target.weaponData.cooldown+15,target.weapon.cooldown+15)
				target.subWeaponA.cooldown=min(target.subWeaponAData.cooldown+15,target.subWeaponA.cooldown+15)*/
				target.weapon.cooldown=max(15,target.weapon.cooldown)
				target.subWeaponA.cooldown=max(15,target.subWeaponA.cooldown)
				if(this.type==188){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].critBuff=max(300,entities.players[d].critBuff)
						}
					}
				}
			break
			case 277:
				entities.players.push(new player(this.layer,this.position.x,this.position.y-10,this.id,0,[],false,findName('SidekickLight',types.player),this.index))
				entities.players[entities.players.length-1].sidekick=true
				entities.players[entities.players.length-1].direction.goal=-54+floor(random(0,2))*108
				entities.players[entities.players.length-1].DOT.damage=0.25
				entities.players[entities.players.length-1].DOT.active=9999
				entities.players[entities.players.length-1].DOT.inflictor=this
			break
			case 340:
				for(let c=0,lc=entities.projectiles.length;c<lc;c++){
					if(entities.projectiles[c].index==this.index&&entities.projectiles[c].type==118){
						entities.projectiles[c].aggro=true
						entities.projectiles[c].goalIndex=target.index
					}
				}
			break
			case 347:
				if(!target.fort){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							if(entities.players[d].subWeaponAType!=735&&entities.players[d].subWeaponAType!=1271){
								entities.players[d].subWeaponA.cooldown=0
								entities.players[d].subWeaponA.reload=0
							}else{
								entities.players[d].subWeaponB.cooldown=0
								entities.players[d].subWeaponB.reload=0
							}
						}
					}
				}
			break
			case 348:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index){
						entities.players[d].speedBuff=max(entities.players[d].speedBuff,360)
						entities.players[d].visible=0
					}
				}
			break
			case 362:
				target.weapon.cooldown+=30
				target.subWeaponA.cooldown+=30
				target.subWeaponB.cooldown+=30
			break
			case 382:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index){
						if(entities.players[d].class()){
							if(entities.players[d].subWeaponA.ammo>0){
								entities.players[d].attack(1)
							}
						}else{
							if(entities.players[d].weapon.ammo>0){
								entities.players[d].attack(0)
							}
						}
					}
				}
			break
			case 403:
				if(!target.fort){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].critBuff=max(entities.players[d].critBuff,180)
						}
					}
				}
			break
			case 407:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					let e=dist(this.position.x,this.position.y,entities.players[d].position.x,entities.players[d].position.y)
					if(entities.players[d].id==0&&entities.players[d]!=target&&entities.players[d].explodable()&&entities.players[d].life>0&&e<60&&((this.id==0?1:0)!=(entities.players[d].id==0?1:0)||this.id==-1||entities.players[d].id==-1||game.pvp&&(this.id!=entities.players[d].id||!rules.teamMode))){
						entities.players[d].takeDamage(this.damage*(1-e/60)*0.5*constrain(1.2-this.timer/this.base.time*10,0.2,1)*min(1,0.5+this.timer*0.125))
						entities.players[d].generalizedTake(this)
					}
				}
			break
			case 408:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index&&entities.players[d].life>0){
						if((entities.players[d].playerData.name=='PlayerSpyC2'||entities.players[d].playerData.name=='PlayerSpyW'&&(entities.players[d].subWeaponCType==1006||entities.players[d].subWeaponCType==1249))){
							entities.players[d].visible=600
							entities.players.push(new player(entities.players[d].layer,entities.players[d].previous.position.x,entities.players[d].previous.position.y+entities.players[d].height/2-12,-1,0,[],false,findName('Decoy',types.player),game.index))
							game.index++
							entities.players[entities.players.length-1].decoy2=true
							entities.players[entities.players.length-1].velocity.x=entities.players[d].velocity.x
							entities.players[entities.players.length-1].velocity.y=entities.players[d].velocity.y
							entities.players[entities.players.length-1].lastingForce[0]=entities.players[d].lastingForce[0]
							entities.players[entities.players.length-1].lastingForce[1]=entities.players[d].lastingForce[1]
							//entities.players[entities.players.length-1].copy=entities.players[d].index
							entities.players[entities.players.length-1].copy=entities.players[d]
							entities.players[entities.players.length-1].copyId=entities.players[d].id
							entities.players[entities.players.length-1].direction.goal=entities.players[d].direction.goal
							entities.players[entities.players.length-1].setColor()
							entities.players[entities.players.length-1].life=0
							entities.players[entities.players.length-1].collect.life=entities.players[d].life
							entities.players[entities.players.length-1].fade=entities.players[d].fade
							entities.players[entities.players.length-1].assort.copyDeaths=entities.players[d].stats.deaths+1
							entities.players[d].fade=0
						}else if(entities.players[d].playerData.name=='PlayerSpyC7'||entities.players[d].playerData.name=='PlayerSpyW'&&entities.players[d].subWeaponCType==1008){
							entities.players[d].visible=600
							entities.players[d].defendBuff=max(entities.players[d].defendBuff,60)
							entities.players[d].speedBuff=max(entities.players[d].speedBuff,60)
						}else if(entities.players[d].playerData.name=='PlayerSpyW'&&entities.players[d].subWeaponCType==1021){
							entities.players[d].visible=600
							entities.players.push(new player(entities.players[d].layer,entities.players[d].previous.position.x,entities.players[d].previous.position.y+entities.players[d].height/2-12,-1,0,[],false,findName('Decoy',types.player),game.index))
							game.index++
							entities.players[entities.players.length-1].decoy=true
							entities.players[entities.players.length-1].life=entities.players[d].life
							//entities.players[entities.players.length-1].copy=entities.players[d].index
							entities.players[entities.players.length-1].copy=entities.players[d]
							entities.players[entities.players.length-1].copyId=entities.players[d].id
							entities.players[entities.players.length-1].direction.goal=entities.players[d].direction.goal
							entities.players[entities.players.length-1].setColor()
						}else{
							entities.players[d].speedBuff=max(entities.players[d].speedBuff,180)
							entities.players[d].visible=0
						}
					}
				}
			break
			case 416: case 468:
				dir=atan2(this.previous.position.x-target.position.x,this.previous.position.y-target.position.y)
				vec=sqrt(this.velocity.x**2+this.velocity.y**2)
				this.velocity.x+=sin(dir)*vec
				this.velocity.y+=cos(dir)*vec
				target.velocity.x-=sin(dir)*vec*target.getKnockback()
				target.velocity.y-=cos(dir)*vec*target.getKnockback()
				target.lastingForce[0]-=0.125*sin(dir)*vec*target.getKnockback()
				target.lastingForce[1]-=0.125*cos(dir)*vec*target.getKnockback()
				//target.stuckTime=max(target.stuckTime,15)
			break
			case 420:
				if(target.life<=0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].position.x=target.position.x
							entities.players[d].position.y=target.position.y+target.height/2-entities.players[d].height/2
						}
					}
				}
			break
			case 421:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					let e=dist(this.position.x,this.position.y,entities.players[d].position.x,entities.players[d].position.y)
					if(entities.players[d]!=target&&entities.players[d].explodable()&&entities.players[d].life>0&&e<60&&((this.id==0?1:0)!=(entities.players[d].id==0?1:0)||this.id==-1||entities.players[d].id==-1||game.pvp&&(this.id!=entities.players[d].id||!rules.teamMode))){
						entities.players[d].takeDamage(this.damage*(1-e/60)*0.5*constrain(1.2-this.timer/this.base.time*10,0.2,1)*min(1,0.5+this.timer*0.125))
						entities.players[d].generalizedTake(this)
					}
				}
				if(target.life<=0&&target.playerData.sizeBuff>1){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].critBuff=max(entities.players[d].critBuff,150)
						}
					}
				}
			break
			case 432:
				target.stunTime=max(target.stunTime,600)
				target.noGravTime=max(target.noGravTime,600)
				target.velocity.x=0
				target.velocity.y=0
				this.addProjectile(new projectile(this.layer,target.position.x,target.position.y,433,this.direction,this.id,this.base.damage,600,this.crit,this.index))
			break
			case 440:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index){
						entities.players[d].speedBuff=max(entities.players[d].speedBuff,240)
					}
				}
			break
			case 441:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index){
						entities.players[d].hasteBuff=max(entities.players[d].hasteBuff,240)
					}
				}
			break
			case 442:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index){
						entities.players[d].defendBuff=max(entities.players[d].defendBuff,240)
					}
				}
			break
			case 454:
				//if(target.life<=0){
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index){
						if(entities.players[d].subPlayerAType>=findName(`PlayerBuild111`,types.player)&&entities.players[d].subPlayerAType<findName(`PlayerBuild111`,types.player)+64){
							entities.players[d].subWeaponA.reload=0
							entities.players[d].subWeaponA.cooldown=0
						}
						if(entities.players[d].subPlayerBType>=findName(`PlayerBuild111`,types.player)&&entities.players[d].subPlayerBType<findName(`PlayerBuild111`,types.player)+64){
							entities.players[d].subWeaponB.reload=0
							entities.players[d].subWeaponB.cooldown=0
						}
						if(entities.players[d].subPlayerCType>=findName(`PlayerBuild111`,types.player)&&entities.players[d].subPlayerCType<findName(`PlayerBuild111`,types.player)+64){
							entities.players[d].subWeaponC.reload=0
							entities.players[d].subWeaponC.cooldown=0
						}
					}
				}
				//}
			break
			case 465:
				if(target.life<=0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].subWeaponA.reload=0
							if(entities.players[d].subPlayerAType>=findName(`PlayerBuild111`,types.player)&&entities.players[d].subPlayerAType<findName(`PlayerBuild111`,types.player)+64){
								entities.players[d].subWeaponA.cooldown=0
							}
							entities.players[d].subWeaponA.ammo=entities.players[d].subWeaponAData.ammo
							entities.players[d].subWeaponB.reload=0
							if(entities.players[d].subPlayerBType>=findName(`PlayerBuild111`,types.player)&&entities.players[d].subPlayerBType<findName(`PlayerBuild111`,types.player)+64){
								entities.players[d].subWeaponB.cooldown=0
							}
							entities.players[d].subWeaponB.ammo=entities.players[d].subWeaponBData.ammo
							entities.players[d].subWeaponC.reload=0
							if(entities.players[d].subPlayerCType>=findName(`PlayerBuild111`,types.player)&&entities.players[d].subPlayerCType<findName(`PlayerBuild111`,types.player)+64){
								entities.players[d].subWeaponC.cooldown=0
							}
							entities.players[d].subWeaponC.ammo=entities.players[d].subWeaponCData.ammo
						}
					}
				}
			break
			case 467:
				if(target.life>0){
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index&&!entities.players[d].inspect.includes(target.index)){
							entities.players[d].inspect.push(target.index)
						}
					}
				}
			break
			case 472:
				dir=atan2(this.previous.position.x-target.position.x,this.previous.position.y-target.position.y)
				vec=sqrt(this.velocity.x**2+this.velocity.y**2)
				this.velocity.x+=sin(dir)*vec
				this.velocity.y+=cos(dir)*vec
				target.velocity.x-=sin(dir)*vec*target.getKnockback()
				target.velocity.y-=cos(dir)*vec*target.getKnockback()
				target.lastingForce[0]-=0.125*sin(dir)*vec*target.getKnockback()
				target.lastingForce[1]-=0.125*cos(dir)*vec*target.getKnockback()
				if(!target.immune()){
					target.freezeTime=max(target.freezeTime,120)
				}
				//target.stuckTime=max(target.stuckTime,15)
			break
			case 480: case 541:
				target.stunTime=max(target.stunTime,15)
				target.noGravTime=max(target.noGravTime,15)
				target.velocity.x=0
				target.velocity.y=0
				this.addProjectile(new projectile(this.layer,target.position.x,target.position.y,481,this.direction,this.id,this.base.damage,600,this.crit,this.index))
				entities.projectiles[entities.projectiles.length-1].objective=target.index
			break
			case 481:
				if(this.objective!=-1&&target.index==this.objective){
					target.stunTime=max(target.stunTime,15)
					target.noGravTime=max(target.noGravTime,15)
				}
			break
			case 511:
				for(let d=0,ld=entities.players.length;d<ld;d++){
					if(entities.players[d].index==this.index&&!entities.players[d].sidekick&&entities.players[d].assort.penalty>=0){
						entities.players[d].assort.penalty=-1
						//entities.players[d].life=max(entities.players[d].life,min(entities.players[d].life+80,entities.players[d].base.life))
						entities.players[d].life=max(entities.players[d].life,min(entities.players[d].life+40,entities.players[d].base.life))
					}
				}
			break
		}
		switch(this.type){
			case 12:
				target.knockback(this.speed*3,this.direction,1,1)
			break
			case 16: case 379:
				target.knockback(this.speed*3.6,this.direction,1,1)
			break
			case 19:
				target.knockback(this.speed*-3,this.direction,1,1)
			break
			case 55:
				target.knockback(this.speed*6,this.direction,1,1)
			break
			case 74: case 81:
				target.knockback(this.speed*1.8,this.direction,1,1)
			break
			case 77:
				target.knockback(this.speed*24,this.direction,1,1)
			break
			case 87:
				target.knockback(this.speed*7.5,this.direction,1,1)
			break
			case 127:
				target.knockback(this.speed*20,this.direction,1,1)
				target.knockbackForce(this.speed*12,this.direction,1,1)
			break
			case 222: case 374: case 449:
				target.knockback(this.speed*8,this.direction,1,1)
				target.knockbackForce(this.speed*2,this.direction,1,1)
			break
			case 223:
				target.knockback(this.speed*12,this.direction,1,1)
				target.knockbackForce(this.speed*6,this.direction,1,1)
			break
			case 269:
				target.knockback(this.speed*15,this.direction,1,1)
				target.knockbackForce(this.speed*9,this.direction,1,1)
			break
			case 287:
				target.knockback(this.speed*12,this.direction,1,1)
				target.knockbackForce(this.speed*12,this.direction,1,1)
			break
			case 288:
				target.knockback(this.speed*9,this.direction,1,1)
				target.knockbackForce(this.speed*4,this.direction,1,1)
			break
			case 319:
				target.knockback(this.speed*18,this.direction,1,1)
				target.knockbackForce(this.speed*9,this.direction,1,1)
			break
			case 322:
				target.knockback(this.speed*15,this.direction,1,1)
			break
			case 335:
				//target.knockbackForce(this.speed*0.1,this.direction,1,1)
				target.knockbackForce(this.speed*0.05,this.direction,1,1)
			break
			case 343:
				target.knockback(this.speed*0.9,this.direction,1,1)
			break
			case 371:
				target.knockback(this.speed*8,this.direction,1,1)
				target.knockbackForce(this.speed*2,this.direction,1,1)
			break
			case 423:
				target.knockback(this.speed*1.8,this.direction,1,1)
			break
			case 424:
				target.knockback(this.speed*10,this.direction,1,1)
				target.knockbackForce(this.speed*2.5,this.direction,1,1)
			break
			case 439:
				target.knockback(this.speed*10,this.direction,1,1)
				target.knockbackForce(this.speed*6,this.direction,1,1)
			break
			case 479:
				if(!this.onTeam(target)){
					target.knockback(this.speed*8,this.direction,1,1)
					target.knockbackForce(this.speed*2,this.direction,1,1)
				}
			break
			case 497:
				target.knockback(this.speed*6,this.direction,1,1)
				target.knockbackForce(this.speed*3,this.direction,1,1)
			break
			case 523: case 540:
				target.knockback(this.speed*4*constrain(1.2-this.timer/this.base.time*8,0.2,1),this.direction,1,1)
				target.knockbackForce(this.speed*0.5*constrain(1.2-this.timer/this.base.time*8,0.2,1),this.direction,1,1)
			break
			case 529:
				target.knockback(this.speed*4,this.direction,1,1)
				target.knockbackForce(this.speed*2,this.direction,1,1)
			break
		}
		if(!target.immune()){
			switch(this.type){
				/*case 12:
					target.knockback(this.speed*3,this.direction,1,1)
				break*/
				case 14: case 46:
					target.weaponType=-1
				break
				/*case 16: case 379:
					target.knockback(this.speed*3.6,this.direction,1,1)
				break*/
				case 18:
					target.velocity.y-=this.speed*abs(lsin(this.direction)*3)
				break
				/*case 19:
					target.knockback(this.speed*-3,this.direction,1,1)
				break*/
				case 23: case 24: case 33: case 35: case 39: case 51:
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=min(entities.players[d].life+this.damage,entities.players[d].base.life)
						}
					}
				break
				case 40:
					target.weapon.cooldown=min(target.weaponData.cooldown+60,target.weapon.cooldown+60)
					target.subWeaponA.cooldown=min(target.subWeaponAData.cooldown+60,target.subWeaponA.cooldown+60)
				break
				case 43: case 186: case 320:
					target.vulnerableTime=max(target.vulnerableTime,300)
				break
				case 44:
					target.stunTime=max(target.stunTime,30)
				break
				case 49:
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=entities.players[d].base.life
						}
					}
				break
				/*case 55:
					target.knockback(this.speed*6,this.direction,1,1)
				break*/
				case 56:
					target.velocity.y-=this.speed*abs(lsin(this.direction)*2)
				break
				case 57:
					target.newWeapon()
				break
				case 59:
					target.vulnerableTime=max(target.vulnerableTime,300)
					target.stunTime=max(target.stunTime,30)
				break
				case 61:
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=min(entities.players[d].life+this.damage,entities.players[d].base.life)
						}
					}
					target.stunTime=max(target.stunTime,60)
				break
				case 67: case 285:
					target.confuseTime=max(target.confuseTime,360)
				break
				/*case 74: case 81:
					target.knockback(this.speed*1.8,this.direction,1,1)
				break*/
				case 76:
					target.stunTime=max(target.stunTime,30)
				break
				/*case 77:
					target.knockback(this.speed*24,this.direction,1,1)
				break*/
				/*case 87:
					target.knockback(this.speed*7.5,this.direction,1,1)
				break*/
				case 94:
					target.stunTime=max(target.stunTime,this.id==0?120:600)
				break
				case 99:
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,100,this.direction,this.id,this.base.damage,this.time,this.crit,this.index))
				break
				case 102: case 115: case 151: case 167: case 175: case 189: case 193: case 202: case 220: case 258:
					target.chillTime=max(target.chillTime,3600)
					if(this.type==202){
						target.stunTime=max(target.stunTime,600)
					}
				break
				case 105:
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].index==this.index){
							entities.players[d].life=min(entities.players[d].life+this.damage,entities.players[d].base.life*2)
						}
					}
				break
				/*case 127:
					target.knockback(this.speed*20,this.direction,1,1)
					target.knockbackForce(this.speed*12,this.direction,1,1)
				break*/
				case 195:
					if(target.life<=0){
						this.addProjectile(new projectile(this.layer,target.position.x,target.position.y,195,this.direction,this.id,this.base.damage,this.time,this.crit,this.index))
					}
				break
				case 212:
					target.shrinkTime=max(target.shrinkTime+15,30)
				break
				/*case 222: case 374: case 449:
					target.knockback(this.speed*8,this.direction,1,1)
					target.knockbackForce(this.speed*2,this.direction,1,1)
				break*/
				case 223:
					/*target.knockback(this.speed*12,this.direction,1,1)
					target.knockbackForce(this.speed*6,this.direction,1,1)*/
					target.stunTime=max(target.stunTime,600)
					target.vulnerableTime=max(target.vulnerableTime,1800)
				break
				case 225:
					for(let d=0,ld=entities.players.length;d<ld;d++){
						if(entities.players[d].id>0&&!entities.players[d].inspect.includes(target.index)){
							entities.players[d].inspect.push(target.index)
						}
					}
				break
				case 231:
					target.stunTime=max(target.stunTime,240)
				break
				/*case 269:
					target.knockback(this.speed*15,this.direction,1,1)
					target.knockbackForce(this.speed*9,this.direction,1,1)
				break*/
				case 281:
					let pos=game.spawner[floor(random(0,game.spawner.length))]
					target.position.x=pos[0]
					target.position.y=pos[1]-target.height/2
				break
				case 287:
					/*target.knockback(this.speed*12,this.direction,1,1)
					target.knockbackForce(this.speed*12,this.direction,1,1)*/
					target.chillTime=max(target.chillTime,3600)
				break
				/*case 288:
					target.knockback(this.speed*9,this.direction,1,1)
					target.knockbackForce(this.speed*4,this.direction,1,1)
				break*/
				case 289:
					target.gasTime=max(7200,target.gasTime+600)
					target.gasser=this.index
					target.stunTime=240
				break
				case 302:
					target.knockback(this.speed*-3,this.direction,1,1)
					target.stunTime=max(target.stunTime,60)
				break
				case 310:
					target.gasTime=max(7200,target.gasTime+3)
					target.gasser=this.index
				break
				/*case 319:
					target.knockback(this.speed*18,this.direction,1,1)
					target.knockbackForce(this.speed*9,this.direction,1,1)
				break
				case 322:
					target.knockback(this.speed*15,this.direction,1,1)
				break
				case 335:
					target.knockbackForce(this.speed*0.1,this.direction,1,1)
				break
				case 343:
					target.knockback(this.speed*0.9,this.direction,1,1)
				break*/
				case 371:
					/*target.knockback(this.speed*8,this.direction,1,1)
					target.knockbackForce(this.speed*2,this.direction,1,1)*/
					//target.gasTime=max(300,target.gasTime+60)
					target.gasTime=max(180,target.gasTime+60)
					target.gasser=this.index
				break
				case 388:
					/*target.weapon.cooldown=max(15,target.weapon.cooldown)
					target.subWeaponA.cooldown=max(15,target.subWeaponA.cooldown)*/
					target.confuseTime=max(15,target.confuseTime)
				break
				case 317:
					this.addProjectile(new projectile(this.layer,this.position.x,this.position.y,209,this.direction,this.id,this.base.damage,600,this.crit,this.index))
				break
				case 324:
					target.shrinkTime=max(target.shrinkTime+30,60)
				break
				case 331:
					target.enigmaTime=max(target.enigmaTime+480,1200)
				break
				case 332:
					target.blindTime=max(target.blindTime+300,900)
				break
				case 336: case 549:
					target.chillTime=max(target.chillTime,300)
				break
				case 338:
					target.gasTime=max(300,target.gasTime+150)
					target.gasser=this.index
				break
				case 346:
					target.chillTime=max(target.chillTime,240)
				break
				case 412:
					target.gasTime=max(30,target.gasTime+15)
					target.gasser=this.index
				break
				/*case 423:
					target.knockback(this.speed*1.8,this.direction,1,1)
				break
				case 424:
					target.knockback(this.speed*10,this.direction,1,1)
					target.knockbackForce(this.speed*2.5,this.direction,1,1)
					//target.knockbackForce(this.speed*5,this.direction,1,1)
				break
				case 439:
					target.knockback(this.speed*10,this.direction,1,1)
					target.knockbackForce(this.speed*6,this.direction,1,1)
				break*/
				case 461:
					//target.confuseTime=max(target.confuseTime,180)
					target.confuseTime=max(target.confuseTime,120)
				break
				case 467:
					target.vulnerableTime=max(target.vulnerableTime,120)
				break
				/*case 479:
					if(!this.onTeam(target)){
						target.knockback(this.speed*8,this.direction,1,1)
						target.knockbackForce(this.speed*2,this.direction,1,1)
					}
				break
				case 497:
					target.knockback(this.speed*6,this.direction,1,1)
					target.knockbackForce(this.speed*3,this.direction,1,1)
				break*/
				case 521:
					target.chillTime=max(target.chillTime,480)
				break
			}
			switch(this.type){
				case 20:
					target.DOT.damage+=this.damage/180
					target.DOT.active=min(120,target.DOT.active+30)
					target.DOT.inflictor=this
				break
				case 37: case 51:
					target.DOT.damage+=this.damage/180
					target.DOT.active=min(120,target.DOT.active+60)
					target.DOT.inflictor=this
				break
				case 50:
					target.DOT.damage+=this.damage/360
					target.DOT.active=min(240,target.DOT.active+90)
					target.DOT.inflictor=this
				break
				case 232: case 321:
					target.DOT.damage+=this.damage/120
					target.DOT.active=min(360,target.DOT.active+180)
					target.DOT.inflictor=this
				break
				case 285: case 323:
					target.DOT.damage+=this.damage/60
					target.DOT.active=min(600,target.DOT.active+300)
					target.DOT.inflictor=this
				break
				case 298: case 324:
					target.DOT.damage+=this.damage/120
					target.DOT.active=max(240,target.DOT.active+120)
					target.DOT.inflictor=this
				break
				case 327:
					target.DOT.damage+=this.damage/60
					target.DOT.active=max(720,target.DOT.active+240)
					target.DOT.inflictor=this
				break
				case 355:
					target.DOT.damage+=this.damage/600
					target.DOT.active=max(450,target.DOT.active+150)
					target.DOT.inflictor=this
				break
				case 383:
					target.DOT.damage+=this.damage/60
					target.DOT.active=max(666,target.DOT.active+333)
					target.DOT.inflictor=this
				break
				case 422:
					target.DOT.damage+=this.damage/60
					target.DOT.active=min(360,target.DOT.active+120)
					target.DOT.inflictor=this
				break
				case 476:
					target.DOT.damage+=this.damage/240
					target.DOT.active=max(240,target.DOT.active+60)
					target.DOT.inflictor=this
				break
				case 492:
					target.DOT.damage+=this.damage/600
					target.DOT.active=max(30,target.DOT.active+15)
					target.DOT.inflictor=this
				break
			}
		}
		if(game.invis){
			target.visible=15
		}
		target.die.killer=this.index
		target.die.projectile=this
		target.collect.time=game.collect
		//target.collect.time=450
	}
}