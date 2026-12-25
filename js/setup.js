function setup(){
    setupLists()

    //createCanvas(windowWidth-40,windowHeight-40)
    createCanvas(windowWidth,windowHeight)
    setupGraphics()
    setupRules()

    let comm=-1
    //58
    if(comm>=0){
        duel={trigger:true,numKey:[0,0],sets:[[0,0],[0,0]],experiment:[-1,[0,-1]]}

        game.classWeapon=true
        //game.pane=false
        //game.noPlayer=true
        //game.traitor=true
        //game.noVisuals=true
        //game.noEnemy=true

        switch(comm){
            case 0:
                //vs scout bot mge
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 1:
                //testing transmission and buff medic
                duel.numKey=[3,6,6]
                duel.sets=[[0,0],[1,0],[7,0]]
                game.players=3
                game.gaming=3
                game.level=136
            break
            case 2:
                //testing charge sticky sniper
                duel.numKey=[3]
                duel.sets=[[5,2]]
                game.players=5
                game.gaming=1
                game.level=47
            break
            case 3:
                //testing mortar rifle
                duel.numKey=[0,9]
                duel.sets=[[0,0],[3,0,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 4:
                //testing caber
                duel.numKey=[0,3]
                duel.sets=[[0,0],[2,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 5:
                //demo vs scout bot mge
                duel.numKey=[3,0]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 6:
                //demo vs donker bot test
                duel.numKey=[3,3]
                duel.sets=[[0,0],[0,5]]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 7:
                //drone test
                duel.numKey=[0,9]
                duel.sets=[[0,0],[0,7,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 8:
                //banner test 1
                duel.numKey=[0,1]
                duel.sets=[[0,0],[0,4]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 9:
                //banner test 2
                duel.numKey=[1]
                duel.sets=[[0,4]]
                game.players=5
                game.gaming=1
                game.level=47
            break
            case 10:
                //alone
                duel.numKey=[0]
                duel.sets=[[0,0]]
                game.players=1
                game.gaming=1
                game.level=117
            break
            case 11:
                //aftershock test 1
                duel.numKey=[0,1]
                duel.sets=[[0,0],[5,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 12:
                //demo vs banner bot test
                duel.numKey=[3,1]
                duel.sets=[[0,0],[0,4]]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 13:
                //banner test 2
                duel.numKey=[3]
                duel.sets=[[0,0]]
                game.players=5
                game.gaming=1
                game.level=131
            break
            case 14:
                //parachute test
                duel.numKey=[0,1]
                duel.sets=[[0,0],[0,1]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 15:
                //donut test
                duel.numKey=[0,6]
                duel.sets=[[0,0],[2,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 16:
                //bluefort micro 7cp test
                duel.numKey=[2,2]
                duel.sets=[[0,0],[0,0]]
                game.players=2
                game.gaming=1
                game.level=135
            break
            case 17:
                //general soldier test 1 (1228-1237)
                duel.numKey=[0,1]
                duel.sets=[[0,0],[6,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 18:
                //general soldier test 2 (1228-1237)
                duel.numKey=[1]
                duel.sets=[[0,5]]
                game.players=1
                game.gaming=1
                game.level=94
            break
            case 19:
                //drone bot test
                duel.numKey=[0,9]
                duel.sets=[[0,0],[0,7,0]]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 20:
                //testing sticky jumper
                duel.numKey=[3]
                duel.sets=[[0,1]]
                game.players=1
                game.gaming=1
                game.level=117
            break
            case 21:
                //classic sheller
                duel.numKey=[3,3]
                duel.sets=[[0,1],[10,6]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 22:
                //scout mge
                duel.numKey=[0,0]
                duel.sets=[[0,0],[0,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 23:
                //kerosene
                duel.numKey=[2]
                duel.sets=[[3,0]]
                game.players=1
                game.gaming=1
                game.level=117
            break
            case 24:
                //confines 7cp line
                duel.numKey=[3]
                duel.sets=[[0,1]]
                game.players=20
                game.gaming=1
                game.level=133
            break
            case 25:
                //snipe demo
                duel.numKey=[3]
                duel.sets=[[1,2]]
                game.players=1
                game.gaming=1
                game.level=117
            break
            case 26:
                //demo vs engineer bot mge
                duel.numKey=[3,5]
                duel.sets[1]=[0,0,0]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 27:
                //testing bushwack bot
                duel.numKey=[3,7]
                duel.sets[1]=[0,7]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 28:
                //testing bot vs bowling ball
                duel.numKey=[0,4]
                duel.sets[0]=[0,7]
                game.players=2
                game.gaming=1
                game.level=119
            break
            case 29:
                //testing sunrise
                duel.numKey=[2,0]
                duel.sets[0]=[0,7]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 30:
                //testing decoy
                duel.numKey=[0,8]
                duel.sets[1]=[0,0,2]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 31:
                //testing chlorine
                duel.numKey=[0,9]
                duel.sets[1]=[0,0,2]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 32:
                //testing mortar rifle
                duel.numKey=[9,9]
                duel.sets=[[3,0,0],[3,0,0]]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 33:
                //nuclearmountain 30p troll mode
                /*duel.numKey=[floor(random(0,10))]
                duel.sets=[[floor(random(0,10)),floor(random(0,10)),floor(random(0,8))]]*/
                duel.numKey=[3]
                duel.sets=[[0,0]]
                game.players=30
                game.gaming=1
                game.level=141
            break
            case 34:
                //testing dead ringer
                duel.numKey=[0,8]
                duel.sets=[[0,0],[0,0,1]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 35:
                //testing mini shotgun
                duel.numKey=[0,5]
                duel.sets=[[0,0],[0,0,2]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 36:
                //testing anticannon
                duel.numKey=[0,4]
                duel.sets=[[0,0],[5,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 37:
                //testing anticannon
                duel.numKey=[0,7]
                duel.sets=[[0,0],[7,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 38:
                //tailwater speedarena
                duel.trigger=false
                game.players=1
                game.gaming=1
                game.level=119
                game.speedArena=true
            break
            case 39:
                //testing adrenaline
                duel.numKey=[0,9]
                duel.sets=[[0,0],[0,5,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 40:
                //testing electric chair
                duel.numKey=[0,8]
                duel.sets=[[0,0],[0,1,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 41:
                //demo vs bazooka bot test
                duel.numKey=[3,1]
                duel.sets=[[0,0],[1,0]]
                game.players=2
                game.gaming=1
                game.level=139
            break
            case 42:
                //snipe pain
                duel.numKey=[0,7]
                duel.sets=[[0,0],[0,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 43:
                //andrew mge
                duel.numKey=[7,7]
                duel.sets=[[0,0],[0,0]]
                game.players=2
                game.gaming=2
                game.level=142
            break
            case 44:
                //lisp arena
                game.players=2
                game.gaming=2
                duel.trigger=false
                game.level=142
            break
            case 45:
                //agar updated
                game.players=1
                game.gaming=1
                duel.trigger=false
                game.level=144
            break
            case 46:
                //testing fresh sniper
                duel.numKey=[0,7]
                duel.sets=[[0,0],[7,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 47:
                //testing cysteine
                game.players=1
                game.gaming=1
                game.level=104
                dev.sight=true
                game.margin=true
            break
            case 48:
                //testing fresh sniper 2
                duel.numKey=[7]
                duel.sets=[[7,0]]
                game.players=5
                game.gaming=1
                game.level=47
            break
            case 49:
                //testing stickies getting sniped
                duel.numKey=[3,7]
                duel.sets=[[0,0],[0,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 50:
                //testing switcher
                duel.numKey=[8,0]
                duel.sets=[[1,0,0],[0,0]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 51:
                //testing candy medic
                duel.numKey=[6,6]
                duel.sets=[[4,7],[4,7]]
                game.players=30
                game.gaming=2
                game.level=141
            break
            case 52:
                //testing prospective medic
                duel.numKey=[6,6]
                duel.sets=[[7,0],[7,0]]
                game.players=2
                game.gaming=2
                game.level=47
            break
            case 53:
                //testing nightwatch
                duel.numKey=[1,1]
                duel.sets=[[0,3],[0,3]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 54:
                //donker vs demo bot test
                duel.numKey=[3,3]
                duel.sets=[[0,5],[0,0]]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 55:
                //testing chainsaw
                duel.numKey=[0,4]
                duel.sets=[[0,0],[0,5]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 56:
                //testing parachute bazooka
                duel.numKey=[0,1]
                duel.sets=[[0,0],[1,1]]
                game.players=2
                game.gaming=2
                game.level=117
            break
            case 57:
                //drone test
                duel.numKey=[9,9]
                duel.sets=[[0,7,0],[0,7,0]]
                game.players=2
                game.gaming=1
                game.level=117
            break
            case 58:
                //daydrinker wq
                duel.numKey=[3,3]
                duel.sets=[[9,0],[9,0]]
                game.players=2
                game.gaming=1
                game.level=117
            break
            //mark test
        }
        /*
        8 - normandy
        22 - steel ad
        23 - steel pvp
        41 - speleo dm
        47 - big data ad
        49 - rusted ad
        55 - tailwater ad
        65 - tailwater 5cp
        69 - cooked koth
        70 - rocksalt pl
        74 - mill dm
        83 - railing ad
        88 - sulfite koth
        94 - confines 7cp
        100 - ferrum ad
        101 - ferrum pvp
        117 - aerial 2 dm
        120 - alloy 2 dm
        131 - lisp ad
        134 - bluefort micro ctf
        135 - bluefort micro 7cp
        136 - normanDBZ sv
        137 - mill 2 dm
        138 - rocksalt ad
        139 - flat
        140 - ferrum 2 ad
        141 - nuclearmountain 30 players troll mode
        142 - lisp dm1
        143 - rocksalt brick (UNPLAYABLE)
        144 - agar updated dm
        */
        menu.level=game.level
        updateRules()
        game.pane=!game.pane?false:menu.level!=7&&menu.level!=16&&menu.level!=108&&menu.level!=109&&menu.level!=112&&menu.level!=129
        if(true){
            game.mission=findName(`Duck Time Deluxe`,types.mission)
            //game.mission=findName(`Duck's Drill`,types.mission)
            formMission(types.mission[game.mission].wave,0)
        }else{
            game.mission=findName('Survival',types.mission)
            generateMission(types.mission[game.mission].wave)
        }
        entities.players=[]
        initialGraphics()
        game.classicWeapon=true
        if(rules.dm){
            game.classicRespawn=false
        }
        if(rules.dm||rules.teamMode||game.level==23||game.level==69||game.level==94||game.level==101){
            game.pvp=true
            updateRules()
        }
        //display.cycle=0
        //newWave()
        game.weapon=[[findName('PlayerRandomDemoman',types.player)],[findName('PlayerRandomDemoman',types.player)],[findName('PlayerRandomDemoman',types.player)],[findName('PlayerRandomDemoman',types.player)]]//[[floor(random(findName('PlayerScout',types.player),findName('PlayerGun',types.player)))]]
        game.weaponTick=[0,0,0,0]
        newLoop()
        stage.scene='main'
        //game.bound=true
        //dev.sight=true
        //game.margin=true

        //entities.players[0].newWeaponSet(findName('PlayerScout',types.player)+floor(random(0,9)))

        /*entities.players[0].newWeaponSet(findName('PlayerBallista',types.player))
        entities.players[1].newWeaponSet(findName('PlayerBallista',types.player))*/
        /*entities.players[1].newWeaponSet(findName('Tank',types.player))
        entities.players[0].position.x=game.edge[0]/2-50
        entities.players[1].position.x=game.edge[0]/2+50
        entities.players[1].id=0
        entities.players[1].multLife(12.5)
        entities.players[1].stuckTime=99999999999999*/
    }
}
function windowResized(){
    //resizeCanvas(windowWidth-40,windowHeight-40)
    resizeCanvas(windowWidth,windowHeight)
}
function mouseClicked(){
    updateMouse(graphics.main[0])
    let set=[]
    let mouse
    switch(stage.scene){
        case 'menumix':
            set=game.mapset
            let ticker=0
            mouse={
                x:(inputs.mouse.x-width/2)*700/height+width/2,
                y:inputs.mouse.y*700/height,
            }
            for(let a=0,la=4+set[menu.mode].length;a<la;a++){
                for(let b=0,lb=a>=4?set[menu.mode][a-4].length:[5,5,3,6][a];b<lb;b++){
                    let pos=a>=4?[
                        //width/2-340+ticker%5*170+(menu.mode==1&&ticker==10||menu.mode==6&&ticker==10?340:ticker>=25?(menu.mode==2?255:340):0),
                        //width/2-340+ticker%5*170+(menu.mode==1&&ticker==10||menu.mode==6&&ticker==10?340:ticker>=25?(menu.mode==2||menu.mode==4?255:340):0),
                        width/2-340+ticker%5*170+(menu.mode==1&&ticker==10||menu.mode==6&&ticker==10?340:ticker>=25?(menu.mode==2||menu.mode==4?255:340):0),
                        355+floor(ticker/5)*55
                    ]:[
                        a==3?width/2+b*140-lb*70+70:width/2+b*170-lb*85+85,
                        90+a*55+(a>=2?15:0)+(a>=3?15:0)+(a>=4?15:0)
                    ]
                    if(a>=4){
                        ticker++
                    }
                    if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:a==3?120:150,height:45})){
                        switch(a){
                            case 0:
                                menu.players=b+1
                            break
                            case 1:
                                menu.gaming=b+1
                            break
                            case 2:
                                menu.weapon=b
                                game.peakWeapon=menu.weapon==1
                                game.classWeapon=menu.weapon==2
                            break
                            case 3:
                                //game.past=b==3&&inPointBox({position:mouse},{position:{x:pos[0]+30,y:pos[1]},width:60,height:45})
                                game.past=b==3&&inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:40,height:45})
                                game.speedArena=b==3&&inPointBox({position:mouse},{position:{x:pos[0]+40,y:pos[1]},width:40,height:45})
                                menu.mode=b+1
                            break
                            case 4:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 1:
                                        game.classicRespawn=false
                                        switch(b){
                                            case 0:
                                                menu.level=6
                                                //vietnam
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=8
                                                }else{
                                                    menu.level=17
                                                }
                                                //normandy
                                            break
                                            case 2:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=15
                                                }else{
                                                    menu.level=18
                                                }
                                                //isonzo
                                            break
                                            case 3:
                                                menu.level=16
                                                //stalingrad
                                            break
                                        }
                                    break
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=19
                                                //doublemountain
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=22
                                                }else{
                                                    menu.level=35
                                                }
                                                game.classicWeapon=true
                                                //steel
                                            break
                                            case 2:
                                                menu.level=25
                                                game.classicWeapon=true
                                                //sulfate
                                            break
                                            case 3:
                                                menu.level=27
                                                //process
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=19
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //doublemountain
                                            break
                                            case 1:
                                                menu.level=23
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //steel
                                            break
                                            case 2:
                                                menu.level=26
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //sulfate
                                            break
                                            case 3:
                                                menu.level=27
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //process
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=45
                                                //vietnam
                                            break
                                            case 1:
                                                menu.level=53
                                                //gray gravel
                                            break
                                            case 2:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=56
                                                }else{
                                                    menu.level=128
                                                }
                                                //shogatsu
                                            break
                                            case 3:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=50
                                                }else{
                                                    menu.level=118
                                                }
                                                //arizona
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 5:
                                        switch(b){
                                            case 0:
                                                menu.level=7
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //pacman
                                            break
                                            case 1:
                                                menu.level=16
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //stalingrad
                                            break
                                            case 2:
                                                menu.level=20
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //prison
                                            break
                                            case 3:
                                                menu.level=21
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //steep
                                            break
                                        }
                                    break
                                    case 6:
                                        switch(b){
                                            case 0:
                                                menu.level=67
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort
                                            break
                                            case 1:
                                                menu.level=78
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort mini
                                            break
                                            case 2:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=95
                                                }else{
                                                    menu.level=134
                                                }
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort tiny
                                            break
                                            case 3:
                                                menu.level=29
                                                game.classicRespawn=false
                                                //gray gravel
                                            break
                                        }
                                    break
                                }
                                menu.mode=0
                            break
                            case 5:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 1:
                                        game.classicRespawn=false
                                        switch(b){
                                            case 0:
                                                menu.level=46
                                                //prison
                                            break
                                            case 1:
                                                menu.level=21
                                                //steep
                                            break
                                            case 2:
                                                menu.level=54
                                                game.classicWeapon=true
                                                //basalt
                                            break
                                            case 3:
                                                menu.level=106
                                                //zone 54
                                            break
                                        }
                                    break
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=32
                                                game.classicWeapon=true
                                                //downward
                                            break
                                            case 1:
                                                menu.level=34
                                                //arizona
                                            break
                                            case 2:
                                                menu.level=39
                                                game.classicWeapon=true
                                                //fragile
                                            break
                                            case 3:
                                                menu.level=40
                                                game.classicWeapon=true
                                                //alloy
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=33
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //downward
                                            break
                                            case 1:
                                                menu.level=38
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //sierra leone
                                            break
                                            case 2:
                                                menu.level=39
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //fragile
                                            break
                                            case 3:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=42
                                                    game.classicWeapon=true
                                                    game.pvp=true
                                                }else{
                                                    menu.level=141
                                                    menu.players*=6
                                                    game.pvp=true
                                                    instant()
                                                }
                                                //nuclearmountain
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=36
                                                }else{
                                                    menu.level=117
                                                }
                                                //aerial
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=52
                                                }else{
                                                    menu.level=120
                                                }
                                                //alloy
                                            break
                                            case 2:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=41
                                                }else{
                                                    menu.level=121
                                                }
                                                //speleo
                                            break
                                            case 3:
                                                menu.level=51
                                                //chasm
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 5:
                                        switch(b){
                                            case 0:
                                                menu.level=102
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //hard hat
                                            break
                                        }
                                    break
                                    case 6:
                                        switch(b){
                                            case 0:
                                                menu.level=30
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //shogatsu
                                            break
                                            case 1:
                                                menu.level=54
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //basalt
                                            break
                                            case 2:
                                                menu.level=43
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //razorpoint
                                            break
                                            case 3:
                                                menu.level=37
                                                game.classicWeapon=true
                                                game.pvp=true
                                                game.classicRespawn=false
                                                //valuation
                                            break
                                        }
                                    break
                                }
                                menu.mode=0
                            break
                            case 6:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 1:
                                        game.classicRespawn=false
                                        switch(b){
                                            case 0:
                                                menu.level=107
                                                //ascent
                                            break
                                            case 1:
                                                menu.level=66
                                                game.classicWeapon=true
                                                //abandoned
                                            break
                                            case 2:
                                                menu.level=136
                                                //normandbz
                                            break
                                        }
                                    break
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=42
                                                //nuclearmountain
                                            break
                                            case 1:
                                                menu.level=47
                                                //big data
                                            break
                                            case 2:
                                                menu.level=49
                                                game.classicWeapon=true
                                                //rusted
                                            break
                                            case 3:
                                                menu.level=55
                                                game.classicWeapon=true
                                                //tailwater
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=44
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //entropy
                                            break
                                            case 1:
                                                menu.level=49
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //rusted
                                            break
                                            case 2:
                                                menu.level=65
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //tailwater
                                            break
                                            case 3:
                                                menu.level=63
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //abandoned
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=92
                                                }else{
                                                    menu.level=119
                                                }
                                                //tailwater
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=60
                                                }else{
                                                    menu.level=122
                                                }
                                                //identify
                                            break
                                            case 2:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=61
                                                }else{
                                                    menu.level=123
                                                }
                                                //hard hat
                                            break
                                            case 3:
                                                menu.level=62
                                                //granary
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 6:
                                        switch(b){
                                            case 0:
                                                menu.level=73
                                                game.pvp=true
                                                game.classicWeapon=true
                                                game.classicRespawn=false
                                                instant()
                                                //aerial
                                            break
                                            case 1:
                                                menu.level=81
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                game.classicRespawn=false
                                                instant()
                                                //cranberry
                                            break
                                            case 2:
                                                menu.level=28
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //blueprint
                                            break
                                        }
                                    break
                                
                                }
                                menu.mode=0
                            break
                            case 7:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=58
                                                //abandoned
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=59
                                                    game.classicWeapon=true
                                                }else{
                                                    menu.level=79
                                                    if(!game.classWeapon){
                                                        game.classicWeapon=true
                                                    }
                                                }
                                                //identify
                                            break
                                            case 2:
                                                menu.level=86
                                                game.classicWeapon=true
                                                //divider
                                            break
                                            case 3:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=70
                                                }else{
                                                    menu.level=138
                                                }
                                                game.classicWeapon=true
                                                //rocksalt
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=69
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //cooked
                                            break
                                            case 1:
                                                menu.level=76
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //divider
                                            break
                                            case 2:
                                                menu.level=84
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //rocksalt
                                            break
                                            case 3:
                                                menu.level=77
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=64
                                                }else{
                                                    menu.level=124
                                                }
                                                //rocksalt
                                            break
                                            case 1:
                                                menu.level=71
                                                //globus
                                            break
                                            case 2:
                                                menu.level=72
                                                //cranberry
                                            break
                                            case 3:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=74
                                                }else{
                                                    menu.level=137
                                                }
                                                //mill
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                                menu.mode=0
                            break
                            case 8:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=68
                                                game.classicWeapon=true
                                                //bluefort
                                            break
                                            case 1:
                                                menu.level=96
                                                game.classicWeapon=true
                                                //bluefort mini
                                            break
                                            case 2:
                                                menu.level=97
                                                game.classicWeapon=true
                                                //bluefort micro
                                            break
                                            case 3:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=83
                                                    game.classicWeapon=true
                                                }else{
                                                    menu.level=82
                                                    if(!game.classWeapon){
                                                        game.classicWeapon=true
                                                    }
                                                }
                                                //railing
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=98
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort mini
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=99
                                                }else{
                                                    menu.level=135
                                                }
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort micro
                                            break
                                            case 2:
                                                menu.level=85
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //railing
                                            break
                                            case 3:
                                                menu.level=88
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //sulfite
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=75
                                                }else{
                                                    menu.level=125
                                                }
                                                //rocketyard
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=91
                                                }else{
                                                    menu.level=126
                                                }
                                                //sulfite
                                            break
                                            case 2:
                                                menu.level=113
                                                //burnt
                                            break
                                            case 3:
                                                menu.level=90
                                                //confines
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                                menu.mode=0
                            break
                            case 9:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=87
                                                game.classicWeapon=true
                                                //burnt
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=89
                                                }else{
                                                    menu.level=94
                                                }
                                                //confines
                                            break
                                            case 2:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-50,y:pos[1]},width:50,height:45})){
                                                    menu.level=100
                                                }else if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:50,height:45})){
                                                    menu.level=140
                                                }else{
                                                    menu.level=103
                                                }
                                                game.classicWeapon=true
                                                //ferrum
                                            break
                                            case 3:
                                                menu.level=104
                                                game.classicWeapon=true
                                                //cysteine
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-50,y:pos[1]},width:50,height:45})){
                                                    menu.level=89
                                                }else if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:50,height:45})){
                                                    menu.level=94
                                                }else{
                                                    menu.level=133
                                                }
                                                game.pvp=true
                                                //menu.players*=3
                                                menu.players*=6
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //confines
                                            break
                                            case 1:
                                                menu.level=101
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //ferrum
                                            break
                                            case 2:
                                                menu.level=105
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //cysteine
                                            break
                                            case 3:
                                                menu.level=109
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //bluestone
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=93
                                                //zone 54
                                            break
                                            case 1:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=110
                                                }else{
                                                    menu.level=127
                                                }
                                                //cysteine
                                            break
                                            case 2:
                                                menu.level=111
                                                //ascent
                                            break
                                            case 3:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=112
                                                }else{
                                                    menu.level=129
                                                }
                                                //bluestone
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                                menu.mode=0
                            break
                            case 10:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=108
                                                //bluestone
                                            break
                                            case 1:
                                                menu.level=131
                                                game.classicWeapon=true
                                                //lisp
                                            break
                                            case 2:
                                                menu.level=136
                                                //normandbz
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=131
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //lisp
                                            break
                                            case 1:
                                                menu.level=132
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //effigy
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=114
                                                }else{
                                                    menu.level=144
                                                }
                                                //agar
                                            break
                                            case 1:
                                                menu.level=130
                                                //falloff
                                            break
                                            case 2:
                                                menu.level=142
                                                //lisp
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                                menu.mode=0
                            break
                        }
                        a=la
                        b=lb
                    }
                }
            }
            updateRules()
        break
        /*
        case 'menu':
            set=[
                [],[
                    ['Vietnam','Normandy','Isonzo','Stalingrad'],
                    ['Prison','Steep','Basalt','Abandoned'],
                ],[
                    ['DoubleMountain','Steel','Sulfate','Process'],
                    ['Downward','Arizona','Fragile','Alloy'],
                    ['NuclearMountain','Big Data','Rusted','Tailwater'],
                    ['Abandoned','Identify','Divider','Rocksalt'],
                    ['Bluefort','Bluefort Mini','Bluefort Micro','Railing'],
                    ['Burnt','Confines','Ferrum'],
                ],[
                    ['DoubleMountain','Steel','Sulfate','Process'],
                    ['Downward','Sierra Leone','Fragile','NuclearMountain'],
                    ['Entropy','Rusted','Tailwater','Abandoned'],
                    ['Cooked','Divider','Rocksalt','Bluefort'],
                    ['Bluefort Mini','Bluefort Micro','Railing','Sulfite'],
                    ['Confines','Ferrum','Blueprint'],
                ],[
                    ['Vietnam','Gray Gravel','Shogatsu','Arizona'],
                    ['Aerial','Alloy','Speleo','Chasm'],
                    ['Tailwater','Identify','Hard Hat','Granary'],
                    ['Rocksalt','Globus','Cranberry','Mill'],
                    ['Rocketyard','Sulfite','Confines','Zone 54'],
                ],[
                    ['Pacman','Stalingrad','Prison','Steep'],
                ],[
                    ['Bluefort','Bluefort Mini','Bluefort Micro','Gray Gravel'],
                    ['Shogatsu','Basalt','Razorpoint','Valuation'],
                    ['Aerial','Cranberry'],
                ],
            ]
            for(let a=0,la=4+set[menu.mode].length;a<la;a++){
                for(let b=0,lb=a>=4?set[menu.mode][a-4].length:[5,5,3,6][a];b<lb;b++){
                    let pos=[a==3?width/2+b*140-lb*70+70:width/2+b*170-lb*85+85,90+a*55+(a>=2?15:0)+(a>=3?15:0)+(a>=4?15:0)]
                    if(inPointBox({position:inputs.mouse},{position:{x:pos[0],y:pos[1]},width:a==3?120:150,height:45})){
                        switch(a){
                            case 0:
                                menu.players=b+1
                            break
                            case 1:
                                menu.gaming=b+1
                            break
                            case 2:
                                menu.weapon=b
                                game.peakWeapon=menu.weapon==1
                                game.classWeapon=menu.weapon==2
                            break
                            case 3:
                                game.past=b==3&&inPointBox({position:inputs.mouse},{position:{x:pos[0]+30,y:pos[1]},width:60,height:45})
                                menu.mode=b+1
                            break
                            case 4:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 1:
                                        game.classicRespawn=false
                                        switch(b){
                                            case 0:
                                                menu.level=6
                                                //vietnam
                                            break
                                            case 1:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=8
                                                }else{
                                                    menu.level=17
                                                }
                                                //normandy
                                            break
                                            case 2:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=15
                                                }else{
                                                    menu.level=18
                                                }
                                                //isonzo
                                            break
                                            case 3:
                                                menu.level=16
                                                //stalingrad
                                            break
                                        }
                                    break
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=19
                                                //doublemountain
                                            break
                                            case 1:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=22
                                                }else{
                                                    menu.level=35
                                                }
                                                game.classicWeapon=true
                                                //steel
                                            break
                                            case 2:
                                                menu.level=25
                                                game.classicWeapon=true
                                                //sulfate
                                            break
                                            case 3:
                                                menu.level=27
                                                //process
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=19
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //doublemountain
                                            break
                                            case 1:
                                                menu.level=23
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //steel
                                            break
                                            case 2:
                                                menu.level=26
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //sulfate
                                            break
                                            case 3:
                                                menu.level=27
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //process
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=45
                                                //vietnam
                                            break
                                            case 1:
                                                menu.level=53
                                                //gray gravel
                                            break
                                            case 2:
                                                menu.level=56
                                                //shogatsu
                                            break
                                            case 3:
                                                menu.level=50
                                                //arizona
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 5:
                                        switch(b){
                                            case 0:
                                                menu.level=7
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //pacman
                                            break
                                            case 1:
                                                menu.level=16
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //stalingrad
                                            break
                                            case 2:
                                                menu.level=20
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //prison
                                            break
                                            case 3:
                                                menu.level=21
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //steep
                                            break
                                        }
                                    break
                                    case 6:
                                        switch(b){
                                            case 0:
                                                menu.level=67
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort
                                            break
                                            case 1:
                                                menu.level=78
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort mini
                                            break
                                            case 2:
                                                menu.level=95
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort tiny
                                            break
                                            case 3:
                                                menu.level=29
                                                game.classicRespawn=false
                                                //gray gravel
                                            break
                                        }
                                    break
                                }
                                menu.mode=0
                            break
                            case 5:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 1:
                                        game.classicRespawn=false
                                        switch(b){
                                            case 0:
                                                menu.level=46
                                                //prison
                                            break
                                            case 1:
                                                menu.level=21
                                                //steep
                                            break
                                            case 2:
                                                menu.level=54
                                                game.classicWeapon=true
                                                //basalt
                                            break
                                            case 3:
                                                menu.level=66
                                                game.classicWeapon=true
                                                //abandoned
                                            break
                                        }
                                    break
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=32
                                                game.classicWeapon=true
                                                //downward
                                            break
                                            case 1:
                                                menu.level=34
                                                //arizona
                                            break
                                            case 2:
                                                menu.level=39
                                                game.classicWeapon=true
                                                //fragile
                                            break
                                            case 3:
                                                menu.level=40
                                                game.classicWeapon=true
                                                //alloy
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=33
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //downward
                                            break
                                            case 1:
                                                menu.level=38
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //sierra leone
                                            break
                                            case 2:
                                                menu.level=39
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //fragile
                                            break
                                            case 3:
                                                menu.level=42
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //nuclearmountain
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=36
                                                //aerial
                                            break
                                            case 1:
                                                menu.level=52
                                                //alloy
                                            break
                                            case 2:
                                                menu.level=41
                                                //speleo
                                            break
                                            case 3:
                                                menu.level=51
                                                //chasm
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 6:
                                        switch(b){
                                            case 0:
                                                menu.level=30
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //shogatsu
                                            break
                                            case 1:
                                                menu.level=54
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //basalt
                                            break
                                            case 2:
                                                menu.level=43
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //razorpoint
                                            break
                                            case 3:
                                                menu.level=37
                                                game.classicWeapon=true
                                                game.pvp=true
                                                game.classicRespawn=false
                                                //valuation
                                            break
                                        }
                                    break
                                }
                                menu.mode=0
                            break
                            case 6:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=42
                                                //nuclearmountain
                                            break
                                            case 1:
                                                menu.level=47
                                                //big data
                                            break
                                            case 2:
                                                menu.level=49
                                                game.classicWeapon=true
                                                //rusted
                                            break
                                            case 3:
                                                menu.level=55
                                                game.classicWeapon=true
                                                //tailwater
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=44
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //entropy
                                            break
                                            case 1:
                                                menu.level=49
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //rusted
                                            break
                                            case 2:
                                                menu.level=65
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //tailwater
                                            break
                                            case 3:
                                                menu.level=63
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //abandoned
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=92
                                                //tailwater
                                            break
                                            case 1:
                                                menu.level=60
                                                //identify
                                            break
                                            case 2:
                                                menu.level=61
                                                //hard hat
                                            break
                                            case 3:
                                                menu.level=62
                                                //granary
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 6:
                                        switch(b){
                                            case 0:
                                                menu.level=73
                                                game.pvp=true
                                                game.classicWeapon=true
                                                game.classicRespawn=false
                                                instant()
                                                //aerial
                                            break
                                            case 1:
                                                menu.level=81
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                game.classicRespawn=false
                                                instant()
                                                //cranberry
                                            break
                                        }
                                    break
                                
                                }
                                menu.mode=0
                            break
                            case 7:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=58
                                                //abandoned
                                            break
                                            case 1:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=59
                                                    game.classicWeapon=true
                                                }else{
                                                    menu.level=79
                                                    if(!game.classWeapon){
                                                        game.classicWeapon=true
                                                    }
                                                }
                                                //identify
                                            break
                                            case 2:
                                                menu.level=86
                                                game.classicWeapon=true
                                                //divider
                                            break
                                            case 3:
                                                menu.level=70
                                                game.classicWeapon=true
                                                //rocksalt
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=69
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //cooked
                                            break
                                            case 1:
                                                menu.level=76
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //divider
                                            break
                                            case 2:
                                                menu.level=84
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //rocksalt
                                            break
                                            case 3:
                                                menu.level=77
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=64
                                                //rocksalt
                                            break
                                            case 1:
                                                menu.level=71
                                                //globus
                                            break
                                            case 2:
                                                menu.level=72
                                                //cranberry
                                            break
                                            case 3:
                                                menu.level=74
                                                //mill
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                                menu.mode=0
                            break
                            case 8:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=68
                                                game.classicWeapon=true
                                                //bluefort
                                            break
                                            case 1:
                                                menu.level=96
                                                game.classicWeapon=true
                                                //bluefort mini
                                            break
                                            case 2:
                                                menu.level=97
                                                game.classicWeapon=true
                                                //bluefort micro
                                            break
                                            case 3:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=83
                                                    game.classicWeapon=true
                                                }else{
                                                    menu.level=82
                                                    if(!game.classWeapon){
                                                        game.classicWeapon=true
                                                    }
                                                }
                                                //railing
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=98
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort
                                            break
                                            case 1:
                                                menu.level=99
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //bluefort
                                            break
                                            case 2:
                                                menu.level=85
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //railing
                                            break
                                            case 3:
                                                menu.level=88
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //sulfite
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=75
                                                //rocketyard
                                            break
                                            case 1:
                                                menu.level=91
                                                //sulfite
                                            break
                                            case 2:
                                                menu.level=90
                                                //confines
                                            break
                                            case 3:
                                                menu.level=93
                                                //zone 54
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                                menu.mode=0
                            break
                            case 9:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=87
                                                game.classicWeapon=true
                                                //burnt
                                            break
                                            case 1:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=89
                                                }else{
                                                    menu.level=94
                                                }
                                                //confines
                                            break
                                            case 2:
                                                menu.level=100
                                                game.classicWeapon=true
                                                //ferrum
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=89
                                                }else{
                                                    menu.level=94
                                                }
                                                game.pvp=true
                                                menu.players*=3
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                                //confines
                                            break
                                            case 1:
                                                menu.level=101
                                                game.classicWeapon=true
                                                game.pvp=true
                                                //ferrum
                                            break
                                            case 2:
                                                menu.level=28
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                                //blueprint
                                            break
                                        }
                                    break
                                }
                                menu.mode=0
                            break
                        }
                        a=la
                        b=lb
                    }
                }
            }
        break
        case 'menu2':
            set=[
                [],[
                    'Vietnam','Normandy','Isonzo','Stalingrad','Prison',
                    'Steep','Gray Gravel','Basalt','Nowhere (WIP)','',
                ],[
                    'DoubleMountain','Steel','Sulfate','Process','Downward',
                    'Arizona','Fragile','Alloy','NuclearMountain','Big Data',
                    'Rusted','Tailwater','Abandoned','Identify','',
                ],[
                    'DoubleMountain','Steel','Sulfate','Process','Downward',
                    'Fragile','NuclearMountain','Razorpoint','Entropy','',
                ],[
                    'Vietnam','Gray Gravel','Shogatsu','Arizona','Aerial',
                    'Alloy','Speleo','Chasm','Identify','Hard Hat',
                ],[
                    'Pacman','Stalingrad','Prison','Steep','Blueprint',
                ],[
                    'Shogatsu','Valuation','Sierra Leone','Basalt','',
                ],
            ]
            for(let a=0,la=4+ceil(set[menu.mode].length/5);a<la;a++){
                for(let b=0,lb=[5,5,3,6,constrain(set[menu.mode].length,0,5),constrain(set[menu.mode].length-5,0,5),constrain(set[menu.mode].length-10,0,5)][a];b<lb;b++){
                    let pos=[a==3?width/2+b*140-lb*70+70:width/2+b*170-lb*85+85,90+a*55+(a>=2?15:0)+(a>=3?15:0)+(a>=4?15:0)]
                    if(inPointBox({position:inputs.mouse},{position:{x:pos[0],y:pos[1]},width:a==3?120:150,height:45})){
                        switch(a){
                            case 0:
                                menu.players=b+1
                            break
                            case 1:
                                menu.gaming=b+1
                            break
                            case 2:
                                menu.weapon=b
                                game.peakWeapon=menu.weapon==1
                                game.classWeapon=menu.weapon==2
                            break
                            case 3:
                                menu.mode=b+1
                            break
                            case 4:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 1:
                                        game.classicRespawn=false
                                        switch(b){
                                            case 0:
                                                menu.level=6
                                            break
                                            case 1:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=8
                                                }else{
                                                    menu.level=17
                                                }
                                            break
                                            case 2:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=15
                                                }else{
                                                    menu.level=18
                                                }
                                            break
                                            case 3:
                                                menu.level=16
                                            break
                                            case 4:
                                                menu.level=46
                                            break
                                        }
                                    break
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=19
                                            break
                                            case 1:
                                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                                    menu.level=22
                                                }else{
                                                    menu.level=35
                                                }
                                                game.classicWeapon=true
                                            break
                                            case 2:
                                                menu.level=25
                                                game.classicWeapon=true
                                            break
                                            case 3:
                                                menu.level=27
                                            break
                                            case 4:
                                                menu.level=32
                                                game.classicWeapon=true
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=19
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 1:
                                                menu.level=23
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 2:
                                                menu.level=26
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 3:
                                                menu.level=27
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                            break
                                            case 4:
                                                menu.level=33
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=45
                                            break
                                            case 1:
                                                menu.level=53
                                            break
                                            case 2:
                                                menu.level=56
                                            break
                                            case 3:
                                                menu.level=50
                                            break
                                            case 4:
                                                menu.level=36
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 5:
                                        switch(b){
                                            case 0:
                                                menu.level=7
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 1:
                                                menu.level=16
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 2:
                                                menu.level=20
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 3:
                                                menu.level=21
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 4:
                                                menu.level=28
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                            break
                                        }
                                    break
                                    case 6:
                                        switch(b){
                                            case 0:
                                                menu.level=30
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 1:
                                                menu.level=37
                                                game.classicWeapon=true
                                                game.pvp=true
                                                game.classicRespawn=false
                                            break
                                            case 2:
                                                menu.level=38
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                            break
                                            case 3:
                                                menu.level=54
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                        }
                                    break
                                }
                                menu.mode=0
                            break
                            case 5:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 1:
                                        game.classicRespawn=false
                                        switch(b){
                                            case 0:
                                                menu.level=21
                                            break
                                            case 1:
                                                menu.level=29
                                            break
                                            case 2:
                                                menu.level=54
                                                game.classicWeapon=true
                                            break
                                        }
                                    break
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=34
                                            break
                                            case 1:
                                                menu.level=39
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 2:
                                                menu.level=40
                                                game.classicWeapon=true
                                            break
                                            case 3:
                                                menu.level=42
                                            break
                                            case 4:
                                                menu.level=47
                                            break
                                        }
                                    break
                                    case 3:
                                        switch(b){
                                            case 0:
                                                menu.level=39
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 1:
                                                menu.level=42
                                                game.classicWeapon=true
                                                game.pvp=true
                                            break
                                            case 2:
                                                menu.level=43
                                                game.classicWeapon=true
                                                game.pvp=true
                                                instant()
                                            break
                                            case 3:
                                                menu.level=44
                                                game.pvp=true
                                                menu.players*=4
                                                if(!game.classWeapon){
                                                    game.classicWeapon=true
                                                }
                                                instant()
                                            break
                                        }
                                    break
                                    case 4:
                                        switch(b){
                                            case 0:
                                                menu.level=52
                                            break
                                            case 1:
                                                menu.level=40
                                            break
                                            case 2:
                                                menu.level=51
                                            break
                                            case 3:
                                                menu.level=60
                                            break
                                            case 4:
                                                menu.level=61
                                            break
                                        }
                                        game.pvp=true
                                        game.classicWeapon=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                                menu.mode=0
                            break
                            case 6:
                                stage.scene='mission'
                                switch(menu.mode){
                                    case 2:
                                        switch(b){
                                            case 0:
                                                menu.level=49
                                                game.classicWeapon=true
                                            break
                                            case 1:
                                                menu.level=55
                                                game.classicWeapon=true
                                            break
                                            case 2:
                                                menu.level=58
                                            break
                                            case 3:
                                                menu.level=59
                                                game.classicWeapon=true
                                            break
                                        }
                                    break
                                }
                                menu.mode=0
                            break
                        }
                    }
                }
            }
        break
        */
        case 'mission':
            mouse={
                x:(inputs.mouse.x-width/2)*700/height+width/2,
                y:inputs.mouse.y*700/height,
            }
            for(let a=0,la=2+(menu.mode==0?0:ceil(menu.list[menu.mode-1].length/5));a<la;a++){
                for(let b=0,lb=a==0?6:a==1?(menu.players>=3&&!game.pvp?6:5):constrain(menu.list[menu.mode-1].length+10-a*5,0,5);b<lb;b++){
                    game.smile=floor(random(0,100))==0
                    if(a==0){
                        let pos=[width/2+b*140-lb*70+70,60+a*55+40]
                        if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:120,height:45})){
                            menu.mode=b+1
                        }
                    }else if(a==1){
                        let pos=[width/2+b*140-lb*70+70,60+a*55+40]
                        //let pos=[width/2+b*170-lb*85+85,60+a*55+40]
                        switch(b){
                            case 0:
                                if(inPointBox({position:mouse},{position:{x:pos[0]-30,y:pos[1]},width:60,height:45})){
                                    //game.diff=max(5,round(game.diff*10-1))/10
                                    game.diffComposite=max(5,round(game.diffComposite*10-1))/10
                                }else if(inPointBox({position:mouse},{position:{x:pos[0]+30,y:pos[1]},width:60,height:45})){
                                    //game.diff=min(20,round(game.diff*10+1))/10
                                    game.diffComposite=min(20,round(game.diffComposite*10+1))/10
                                }
                                /*if(inPointBox({position:mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                    game.diff=max(5,round(game.diff*10-1))/10
                                }else if(inPointBox({position:mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                    game.diff=min(20,round(game.diff*10+1))/10
                                }*/
                            break
                            case 1:
                                //if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:120,height:45})){
                                    game.deathlink=!game.deathlink
                                }
                            break
                            case 2:
                                //if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:120,height:45})){
                                    game.noStat=!game.noStat
                                }
                            break
                            case 3:
                                //if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:120,height:45})){
                                    game.killStreak=!game.killStreak
                                }
                            break
                            case 4:
                                //if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:120,height:45})){
                                    game.spectateSpawn[0]=!game.spectateSpawn[0]
                                    game.spectateSpawn[1]=!game.spectateSpawn[1]
                                }
                            break
                            case 5:
                                //if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:120,height:45})){
                                    game.traitor=!game.traitor
                                }
                            break
                        }
                    }else{
                        let pos=[width/2+b*170-lb*85+85,60+a*55+40]
                        if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                            let unit=menu.list[menu.mode-1][a*5+b-10]
                            game.players=menu.players
                            game.gaming=menu.gaming
                            if(game.attacker){
                                game.classicWeapon=true
                                game.classicRespawn=true
                            }
                            if(game.classicWeapon||game.randomizer||game.selector){
                                game.level=game.pvp&&menu.level==22?23:game.pvp&&menu.level==25?26:menu.level
                            }else{
                                game.level=menu.level==79||menu.level==82?80:game.classWeapon?(rules.teamMode||game.level==81?116:115):13
                            }
                            updateRules()
                            game.mission=unit
                            entities.players=[]
                            game.pane=!game.pane?false:menu.level!=7&&menu.level!=16&&menu.level!=108&&menu.level!=109&&menu.level!=112&&menu.level!=129
                            initialGraphics()
                            if(game.level==29){
                                newWave()
                            }else if(game.level!=37){
                                newLoop()
                            }
                            stage.scene='wave'
                            if(types.mission[game.mission].wave[0].length==0){
                                if(types.mission[game.mission].name=='Duck Time Deluxe'){
                                    formMission(types.mission[game.mission].wave,0)
                                }else if(types.mission[game.mission].name=='Patchwork'){
                                    compileMission(types.mission[game.mission].wave)
                                }else{
                                    generateMission(types.mission[game.mission].wave,types.mission[game.mission].name)
                                }
                            }
                            if(game.usurp){
                                game.usurpIndex=floor(random(0,game.players))
                            }
                            if(types.mission[game.mission].wave.length==1&&game.instantWave){
                                stage.scene='main'
                                display.cycle=0
                                if(game.level==37){
                                    newWave()
                                }
                            }
                        }
                    }
                }
            }
        break
        case 'options':
            mouse={
                x:(inputs.mouse.x-width/2)*700/height+width/2,
                y:inputs.mouse.y*700/height,
            }
            for(let a=0,la=2;a<la;a++){
                for(let b=0,lb=[3,1][a];b<lb;b++){
                    game.smile=floor(random(0,100))==0
                    if(a==0){
                        let pos=[width/2+b*170-lb*85+85,60+a*55+40]
                        switch(b){
                            case 0:
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                    game.noStat=!game.noStat
                                }
                            break
                            case 1:
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                    game.killStreak=!game.killStreak
                                }
                            break
                            case 2:
                                if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                                    game.spectateSpawn[0]=!game.spectateSpawn[0]
                                    game.spectateSpawn[1]=!game.spectateSpawn[1]
                                }
                            break
                        }
                    }else{
                        let pos=[width/2+b*170-lb*85+85,60+a*55+40]
                        if(inPointBox({position:mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                            stage.scene='main'
                        }
                    }
                }
            }
        break
        case 'menuFull':
            for(let a=0,la=game.deprecate?11:10;a<la;a++){
                for(let b=0,lb=[5,5,3,5,5,5,5,5,5,1,2][a];b<lb;b++){
                    let pos=[width/2+b*170-lb*85+85,90+a*55+(a>=2?15:0)+(a>=3?15:0)]
                    if(inPointBox({position:inputs.mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                        switch(a){
                            case 0:
                                menu.players=b+1
                            break
                            case 1:
                                menu.gaming=b+1
                            break
                            case 2:
                                menu.weapon=b
                                game.peakWeapon=menu.weapon==1
                                game.classWeapon=menu.weapon==2
                            break
                            case 3:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=6
                                        }else{
                                            menu.level=45
                                            game.classicWeapon=true
                                            game.pvp=true
                                            game.classicRespawn=false
                                            instant()
                                        }
                                    break
                                    case 1:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=8
                                        }else{
                                            menu.level=17
                                        }
                                        game.classicRespawn=false
                                    break
                                    case 2:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=15
                                        }else{
                                            menu.level=18
                                        }
                                        game.classicRespawn=false
                                    break
                                    case 3:
                                        menu.level=16
                                        game.classicRespawn=false
                                    break
                                    case 4:
                                        menu.level=19
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                            game.classicWeapon=true
                                            game.pvp=true
                                        }
                                    break
                                }
                            break
                            case 4:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=20
                                            game.classicWeapon=true
                                            game.pvp=true
                                        }else{
                                            menu.level=46
                                            game.classicRespawn=false
                                        }
                                    break
                                    case 1:
                                        menu.level=21
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                            game.classicWeapon=true
                                            game.pvp=true
                                        }else{
                                            game.classicRespawn=false
                                        }
                                    break
                                    case 2:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-50,y:pos[1]},width:50,height:45})){
                                            menu.level=22
                                            game.classicWeapon=true
                                        }else if(inPointBox({position:inputs.mouse},{position:{x:pos[0],y:pos[1]},width:50,height:45})){
                                            menu.level=23
                                            game.classicWeapon=true
                                            game.pvp=true
                                        }else{
                                            menu.level=35
                                            game.classicWeapon=true
                                        }
                                    break
                                    case 3:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=25
                                            game.classicWeapon=true
                                        }else{
                                            menu.level=26
                                            game.classicWeapon=true
                                            game.pvp=true
                                        }
                                    break
                                    case 4:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=27
                                        }else{
                                            menu.level=27
                                            game.classicWeapon=true
                                            game.pvp=true
                                            instant()
                                        }
                                    break
                                }
                            break
                            case 5:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        game.classicRespawn=false
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=29
                                        }else{
                                            menu.level=53
                                            game.pvp=true
                                            game.classicWeapon=true
                                            instant()
                                        }
                                    break
                                    case 1:
                                        game.classicWeapon=true
                                        game.pvp=true
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=30
                                        }else{
                                            menu.level=56
                                            game.classicRespawn=false
                                            instant()
                                        }
                                    break
                                    case 2:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=32
                                            game.classicWeapon=true
                                        }else{
                                            menu.level=33
                                            game.classicWeapon=true
                                            game.pvp=true
                                        }
                                    break
                                    case 3:
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=34
                                        }else{
                                            menu.level=50
                                            game.classicWeapon=true
                                            game.pvp=true
                                            game.awn=false
                                            instant()
                                        }
                                    break
                                    case 4:
                                        menu.level=36
                                        game.classicWeapon=true
                                        game.pvp=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                            break
                            case 6:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        menu.level=37
                                        game.classicWeapon=true
                                        game.pvp=true
                                        game.classicRespawn=false
                                    break
                                    case 1:
                                        menu.level=38
                                        game.classicWeapon=true
                                        game.pvp=true
                                        instant()
                                    break
                                    case 2:
                                        menu.level=39
                                        game.classicWeapon=true
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                            game.pvp=true
                                        }
                                    break
                                    case 3:
                                        game.classicWeapon=true
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                            menu.level=40
                                        }else{
                                            menu.level=52
                                            game.pvp=true
                                            game.classicRespawn=false
                                            instant()
                                        }
                                    break
                                    case 4:
                                        menu.level=41
                                        game.classicWeapon=true
                                        game.pvp=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                }
                            break
                            case 7:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        menu.level=42
                                        if(inPointBox({position:inputs.mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                            game.classicWeapon=true
                                            game.pvp=true
                                        }
                                    break
                                    case 1:
                                        menu.level=43
                                        game.classicWeapon=true
                                        game.pvp=true
                                        instant()
                                    break
                                    case 2:
                                        menu.level=44
                                        game.pvp=true
                                        menu.players*=4
                                        if(!game.classWeapon){
                                            game.classicWeapon=true
                                        }
                                        instant()
                                    break
                                    case 3:
                                        menu.level=47
                                    break
                                    case 4:
                                        menu.level=49
                                        game.classicWeapon=true
                                    break
                                }
                            break
                            case 8:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        menu.level=51
                                        game.classicWeapon=true
                                        game.pvp=true
                                        game.classicRespawn=false
                                        instant()
                                    break
                                    case 1:
                                        menu.level=54
                                        game.classicWeapon=true
                                        game.pvp=true
                                    break
                                    case 2:
                                        menu.level=55
                                        game.classicWeapon=true
                                    break
                                    case 3:
                                        menu.level=58
                                    break
                                    case 4:
                                        menu.level=59
                                        game.classicWeapon=true
                                    break
                                }
                            break
                            case 9:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        menu.level=28
                                        game.classicWeapon=true
                                        game.pvp=true
                                        instant()
                                    break
                                }
                            break
                            case 10:
                                stage.scene='mission'
                                game.classicRespawn=true
                                switch(b){
                                    case 0:
                                        menu.level=7
                                        game.classicWeapon=true
                                        game.pvp=true
                                    break
                                    case 1:
                                        menu.level=24
                                        game.classicWeapon=true
                                        game.pvp=true
                                    break
                                }
                            break
                        }
                    }
                }
            }
        break
        case 'menuLegacy':
            for(let a=0,la=7;a<la;a++){
                for(let b=0,lb=[5,5,6,6,4,4,1][a];b<lb;b++){
                    let pos=[width/2+b*170-lb*85+85,60+a*55+40+(a>=2?15:0)+(a>=4?15:0)+(a>=6?15:0)]
                    if(inPointBox({position:inputs.mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                        if(a==0){
                            menu.players=b+1
                        }else if(a==1){
                            menu.gaming=b+1
                        }else if(a==2){
                            if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                menu.level=[6,7,8,15,16,19][b]
                            }else if(inPointBox({position:inputs.mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                menu.level=[6,7,17,18,16,19][b]
                            }
                        }else if(a==3){
                            menu.level=[20,21,22,24,25,27][b]
                        }else if(a==4){
                            if(menu.weapon==1&&b==4||menu.weapon==4&&b==1){
                                menu.weapon=7
                            }else if(menu.weapon==1&&b==3||menu.weapon==3&&b==1){
                                menu.weapon=6
                            }else if(menu.weapon==1&&b==2||menu.weapon==2&&b==1){
                                menu.weapon=5
                            }else{
                                menu.weapon=b
                            }
                        }else if(a==5){
                            if(b==2){
                                if(inPointBox({position:inputs.mouse},{position:{x:pos[0]-37.5,y:pos[1]},width:75,height:45})){
                                    if(game.pvp&&!game.usurp){
                                        game.pvp=false
                                    }else{
                                        game.pvp=true
                                        game.usurp=false
                                    }
                                }else if(inPointBox({position:inputs.mouse},{position:{x:pos[0]+37.5,y:pos[1]},width:75,height:45})){
                                    if(game.pvp&&game.usurp){
                                        game.pvp=false
                                        game.usurp=false
                                    }else{
                                        game.pvp=true
                                        game.usurp=true
                                    }
                                }
                            }else{
                                game[['classicRespawn','invis','pvp','attacker'][b]]=!game[['classicRespawn','invis','pvp','attacker'][b]]
                            }
                        }else{
                            stage.scene='mission'
                        }
                    }
                }
            }
        break
        case 'missionFull':
            let tick=0
            for(let a=0,la=11;a<la;a++){
                for(let b=0,lb=[5,5,5,5,5,5,5,5,5,5,3][a];b<lb;b++){
                    let pos=[width/2+b*170-lb*85+85,60+a*55+40]
                    if(inPointBox({position:inputs.mouse},{position:{x:pos[0],y:pos[1]},width:150,height:45})){
                        /*switch(menu.weapon){
                            case 1:
                                game.peakWeapon=true
                            break
                            case 2:
                                game.classicWeapon=true
                            break
                            case 3:
                                game.selector=true
                            break
                            case 4:
                                game.mainline=true
                            break
                            case 5:
                                game.peakWeapon=true
                                game.classicWeapon=true
                            break
                            case 6:
                                game.peakWeapon=true
                                game.selector=true
                            break
                            case 7:
                                game.peakWeapon=true
                                game.mainline=true
                            break
                        }*/
                        game.players=menu.players
                        game.gaming=menu.gaming
                        if(game.attacker){
                            game.classicWeapon=false
                        }
                        if(game.classicWeapon||game.randomizer||game.selector){
                            game.level=game.pvp&&menu.level==22?23:game.pvp&&menu.level==25?26:menu.level
                        }else{
                            game.level=game.classWeapon?(rules.teamMode?116:115):13
                        }
                        updateRules()
                        game.mission=menu.list[tick]
                        entities.players=[]
                        game.pane=!game.pane?false:menu.level!=7&&menu.level!=16&&menu.level!=108&&menu.level!=109&&menu.level!=112&&menu.level!=129
                        initialGraphics()
                        if(game.level==29){
                            newWave()
                        }else if(game.level!=37){
                            newLoop()
                        }
                        stage.scene='wave'
                        if(types.mission[game.mission].wave[0].length==0){
                            generateMission(types.mission[game.mission].wave)
                        }
                        if(game.usurp){
                            game.usurpIndex=floor(random(0,game.players))
                        }
                        if(types.mission[game.mission].wave.length==1&&game.instantWave){
                            stage.scene='main'
                            display.cycle=a
                            if(game.level==37){
                                newWave()
                            }
                        }
                    }
                    tick++
                }
            }
        break
        case 'wave':
            mouse={
                x:(inputs.mouse.x-width/2)*700/height+width/2,
                y:(inputs.mouse.y-height/2)*700/height+height/2,
            }
            for(let a=0,la=types.mission[game.mission].wave.length;a<la;a++){
                let lb=types.mission[game.mission].wave[a].length
                if(la>20){
                    if(inPointBox({position:mouse},{position:{x:width/2+(a%5)*210-420,y:height/2-260+floor(a/5)*130},width:200,height:120})){
                        stage.scene='main'
                        display.cycle=a
                        if(game.level==37){
                            newWave()
                        }
                    }
                }else if(lb>44){
                    if(inPointBox({position:mouse},{position:{x:width/2+(a%4)*210-210,y:height/2+floor(a/4)*310},width:410,height:610})){
                        stage.scene='main'
                        display.cycle=a
                        if(game.level==37){
                            newWave()
                        }
                    }
                }else if(lb>22){
                    if(inPointBox({position:mouse},{position:{x:width/2+(a%4)*210-315,y:height/2+floor(a/4)*310},width:200,height:610})){
                        stage.scene='main'
                        display.cycle=a
                        if(game.level==37){
                            newWave()
                        }
                    }
                }else{
                    if(inPointBox({position:mouse},{position:{x:width/2+(a%4)*210-315,y:height/2-155+floor(a/4)*310},width:200,height:300})){
                        stage.scene='main'
                        display.cycle=a
                        if(game.level==37){
                            newWave()
                        }
                    }
                }
            }
        break
    }
}
function instant(){
    game.players=menu.players
    game.gaming=menu.gaming
    updateRules()
    if(game.classicWeapon||game.randomizer||game.selector){
        game.level=game.pvp&&menu.level==22?23:game.pvp&&menu.level==25?26:menu.level
    }else{
        game.level=menu.level==79||menu.level==82?80:game.classWeapon?(rules.teamMode||game.level==81?116:115):13
    }
    updateRules()
    game.mission=0
    entities.players=[]
    game.pane=!game.pane?false:menu.level!=7&&menu.level!=16&&menu.level!=108&&menu.level!=109&&menu.level!=112&&menu.level!=129
    initialGraphics()
    newLoop()
    stage.scene='wave'
    if(types.mission[game.mission].wave[0].length==0){
        generateMission(types.mission[game.mission].wave)
    }
    stage.scene=rules.dm?'main':'options'
    display.cycle=0
}
function keyPressed(){
    switch(stage.scene){
        case 'menumix':
            let set=game.mapset
            let ticker=0
            for(let a=0,la=4+set[menu.mode].length;a<la;a++){
                for(let b=0,lb=a>=4?set[menu.mode][a-4].length:[5,5,0,6][a];b<lb;b++){
                    if(key==`1234567890abcdefghijklmnopqrstuvwxyz`[ticker]||key==`1234567890ABCEFGHIJKLMNOPQRSTUVWXYZ`[ticker]){
                        switch(a){
                            case 0:
                                menu.players=b+1
                            break
                            case 1:
                                menu.gaming=b+1
                            break
                            case 3:
                                menu.mode=b+1
                            break
                        }
                        a=la
                        b=lb
                    }
                    ticker++
                }
            }
            updateRules()
        break
        case 'options':
            if(key==`Enter`){
                stage.scene='main'
            }
        break
    }        
    switch(key){
        case 'ArrowLeft': inputs.keys[0][0]=true;inputs.tap[0][0]=true; break
        case 'ArrowRight': inputs.keys[0][1]=true;inputs.tap[0][1]=true; break
        case 'ArrowUp': inputs.keys[0][2]=true;inputs.tap[0][2]=true; break
        case 'ArrowDown': case '/': inputs.keys[0][3]=true;inputs.tap[0][3]=true; break
        case 'Shift': inputs.release[0][0]=true;entities.projectiles.forEach(proj=>proj.attemptDet()); break
        case 'a': case 'A': inputs.keys[1][0]=true;inputs.tap[1][0]=true; break
        case 'd': case 'D': case `e`: case `E`: inputs.keys[1][1]=true;inputs.tap[1][1]=true; break
        case 'w': case 'W': inputs.keys[1][2]=true;inputs.tap[1][2]=true; break
        case 's': case 'S': inputs.keys[1][3]=true;inputs.tap[1][3]=true; break
        case 'q': case 'Q': inputs.release[1][0]=true;entities.projectiles.forEach(proj=>proj.attemptDet()); break
        case 'j': case 'J': inputs.keys[2][0]=true;inputs.tap[2][0]=true; break
        case 'l': case 'L': inputs.keys[2][1]=true;inputs.tap[2][1]=true; break
        case 'i': case 'I': inputs.keys[2][2]=true;inputs.tap[2][2]=true; break
        case 'k': case 'K': inputs.keys[2][3]=true;inputs.tap[2][3]=true; break
        case 'u': case 'U': inputs.release[2][0]=true;entities.projectiles.forEach(proj=>proj.attemptDet()); break
        case 'f': case 'F': inputs.keys[3][0]=true;inputs.tap[3][0]=true; break
        case 'h': case 'H': inputs.keys[3][1]=true;inputs.tap[3][1]=true; break
        case 't': case 'T': inputs.keys[3][2]=true;inputs.tap[3][2]=true; break
        case 'g': case 'G': inputs.keys[3][3]=true;inputs.tap[3][3]=true; break
        case 'r': case 'R': inputs.release[3][0]=true;entities.projectiles.forEach(proj=>proj.attemptDet()); break
        case '4': inputs.keys[4][0]=true;inputs.tap[4][0]=true; break
        case '6': inputs.keys[4][1]=true;inputs.tap[4][1]=true; break
        case '8': inputs.keys[4][2]=true;inputs.tap[4][2]=true; break
        case '5': inputs.keys[4][3]=true;inputs.tap[4][3]=true; break
        case '7': inputs.release[4][0]=true; break

        case '-':
            if(stage.scene=='mission'){
                //game.diff=max(5,round(game.diff*10-1))/10
                game.diffComposite=max(5,round(game.diffComposite*10-1))/10
            }
        break
        case '+':
            if(stage.scene=='mission'){
                //game.diff=min(20,round(game.diff*10+1))/10
                game.diffComposite=min(20,round(game.diffComposite*10+1))/10
            }
        break
    }
    if(game.emergencyKey){
        switch(key){
            case '[': case '{': inputs.keys[0][0]=true;inputs.tap[0][0]=true; break
            case '|': case '\\': inputs.keys[0][1]=true;inputs.tap[0][1]=true; break
            case '=': case '+': inputs.keys[0][2]=true;inputs.tap[0][2]=true; break
            case ']': case '}': inputs.keys[0][3]=true;inputs.tap[0][3]=true; break
            case '-': case '_': inputs.release[0][0]=true; break
            case 'b': case 'B': inputs.keys[2][0]=true;inputs.tap[2][0]=true; break
            case 'm': case 'M': inputs.keys[2][1]=true;inputs.tap[2][1]=true; break
            case 'h': case 'H': inputs.keys[2][2]=true;inputs.tap[2][2]=true; break
            case 'n': case 'N': inputs.keys[2][3]=true;inputs.tap[2][3]=true; break
            case 'g': case 'G': inputs.release[2][0]=true; break
        }
    }
}
function keyReleased(){
    switch(key){
        case 'ArrowLeft': inputs.keys[0][0]=false; break
        case 'ArrowRight': inputs.keys[0][1]=false; break
        case 'ArrowUp': inputs.keys[0][2]=false; break
        case 'ArrowDown': case '/':
            inputs.keys[0][3]=false
            inputs.release[0][1]=true
            entities.players.forEach(player=>player.onRelease(0))
        break
        case 'a': case 'A': inputs.keys[1][0]=false; break
        case 'd': case 'D': case `e`: case `E`: inputs.keys[1][1]=false; break
        case 'w': case 'W': inputs.keys[1][2]=false; break
        case 's': case 'S':
            inputs.keys[1][3]=false
            inputs.release[1][1]=true
            entities.players.forEach(player=>player.onRelease(1))
        break
        case 'j': case 'J': inputs.keys[2][0]=false; break
        case 'l': case 'L': inputs.keys[2][1]=false; break
        case 'i': case 'I': inputs.keys[2][2]=false; break
        case 'k': case 'K': 
            inputs.keys[2][3]=false
            inputs.release[2][1]=true
            entities.players.forEach(player=>player.onRelease(2))
        break
        case 'f': case 'F': inputs.keys[3][0]=false; break
        case 'h': case 'H': inputs.keys[3][1]=false; break
        case 't': case 'T': inputs.keys[3][2]=false; break
        case 'g': case 'G':
            inputs.keys[3][3]=false
            inputs.release[3][1]=true
            entities.players.forEach(player=>player.onRelease(3))
        break
        case '4': inputs.keys[4][0]=false; break
        case '6': inputs.keys[4][1]=false; break
        case '8': inputs.keys[4][2]=false; break
        case '5':
            inputs.keys[4][3]=false
            inputs.release[4][1]=true
            entities.players.forEach(player=>player.onRelease(4))
        break
    }
    if(game.emergencyKey){
        switch(key){
            case '[': case '{': inputs.keys[0][0]=false; break
            case '|': case '\\': inputs.keys[0][1]=false; break
            case '=': case '+': inputs.keys[0][2]=false; break
            case ']': case '}': inputs.keys[0][3]=false; break
            case 'b': case 'B': inputs.keys[2][0]=false; break
            case 'm': case 'M': inputs.keys[2][1]=false; break
            case 'h': case 'H': inputs.keys[2][2]=false; break
            case 'n': case 'N': inputs.keys[2][3]=false; break
        }
    }
}