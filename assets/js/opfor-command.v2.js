/* OpFor Command - the whole application.
 *
 * Extracted from opfor-command.html, where it sat inline at line 548 and made
 * that page 368 KB. As a file it is separately cacheable, the service worker
 * can hold it as a static asset for offline use, and it is editable without
 * scrolling past 500 lines of markup.
 *
 * THE FILENAME CARRIES A VERSION ON PURPOSE. _headers caches this path for a
 * year as immutable, which is only safe because a change ships as a new name.
 * To edit it:
 *   1. rename to opfor-command.v3.js (v2: security hardening, Dec 2026)
 *   2. update the <script src> in opfor-command.html
 *   3. update the path in _headers
 * Editing in place without renaming means returning visitors keep the old
 * copy for up to a year.
 *
 * Loaded with `defer`, so it runs after the document is parsed - the same
 * point the inline version ran at, since it was the last thing in <body>.
 */
const FALLBACK = [{"c":"Anubis","t":30,"tech":"IS","v":[{"n":"ABS-3L","r":"Missile Boat","d":[1,2,1,0],"a":3,"s":1,"o":0,"b":"ECM,IF1,STL","m":[8,12,0],"pv":30,"bv":951,"e":"Civil War","f":["FreeRasalhague","Marian"],"w":["1x ER Small Laser","4x LRM 5"],"hs":"10 IS Double"},{"n":"ABS-3R","r":"Missile Boat","d":[1,2,1,0],"a":4,"s":1,"o":0,"b":"ECM,IF1,STL","m":[8,12,0],"pv":34,"bv":970,"e":"Civil War","f":["FreeRasalhague","Marian"],"w":["1x ER Small Laser","1x Rocket Launcher 10","2x LRM 5","2x Rocket Launcher 15"],"hs":"10 IS Double"},{"n":"ABS-3T","r":"Striker","d":[2,2,1,0],"a":3,"s":1,"o":1,"b":"ECM,ENE,STL","m":[8,12,0],"pv":31,"bv":1150,"e":"Civil War","f":["FreeRasalhague","StIvesCompact"],"w":["2x ER Medium Laser","1x ER Small Laser","1x ER Large Laser"],"hs":"12 IS Double"},{"n":"ABS-3MC","r":"Missile Boat","d":[2,2,1,0],"a":3,"s":1,"o":0,"b":"AECM,IF1,STL","m":[8,12,0],"pv":32,"bv":1074,"e":"Early Republic","f":["ComStar","FreeRasalhague","Mercenaries"],"w":["2x ER Medium Laser","2x Enhanced LRM 5"],"hs":"10 IS Double"},{"n":"ABS-4C","r":"Missile Boat","d":[2,2,1,0],"a":3,"s":1,"o":0,"b":"ECM,IF1,STL","m":[8,12,0],"pv":31,"bv":833,"e":"Early Republic","f":["FreeRasalhague","StIvesCompact"],"w":["2x ER Small Laser","2x MML 5"],"hs":"10 IS Double"}]},{"c":"Archer","t":70,"tech":"IS","v":[{"n":"ARC-1A","r":"Missile Boat","d":[2,3,3,0],"a":6,"s":6,"o":1,"b":"IF2,LRM1/2/2","m":[3,5,0],"pv":36,"bv":1269,"e":"Age of War","f":["Canopus","FedCom","Kurita","Marian","Marik","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","2x LRM 20"],"hs":"10 Single"},{"n":"ARC-2R","r":"Missile Boat","d":[2,3,3,0],"a":7,"s":6,"o":1,"b":"IF2,LRM1/2/2,REAR1/1/-","m":[4,6,0],"pv":39,"bv":1477,"e":"Age of War","f":["Liao","StIvesCompact"],"w":["4x Medium Laser","2x LRM 20"],"hs":"10 Single"},{"n":"ARC-2Rb","r":"Missile Boat","d":[3,5,4,0],"a":7,"s":6,"o":0,"b":"CASE,IF2,REAR1/1/-","m":[4,6,0],"pv":44,"bv":1705,"e":"Star League","f":["ClanGhostBear","ClanWolf","Marik","StIvesCompact"],"w":["3x Medium Laser","2x LRM 20"],"hs":"10 IS Double"},{"n":"C","r":"Missile Boat","d":[4,4,3,0],"a":7,"s":6,"o":0,"b":"IF2,LRM2/2/2,REAR1/1/-","m":[4,6,0],"pv":42,"bv":1811,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanFireMandrill","ClanGoliathScorpion","ClanJadeFalcon","ClanWolf","Davion","FedCom","FedSuns","Kurita","StarLeague"],"w":["4x ER Medium Laser","2x LRM 20"],"hs":"20 Single"},{"n":"ARC-2K","r":"Missile Boat","d":[2,2,2,0],"a":6,"s":6,"o":2,"b":"IF2","m":[4,6,0],"pv":34,"bv":1356,"e":"Early Succession War","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x Large Laser","2x LRM 15"],"hs":"12 Single"}]},{"c":"Assassin","t":40,"tech":"IS","v":[{"n":"ASN-21","r":"Scout","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"IF0*","m":[7,11,7],"pv":22,"bv":749,"e":"Star League","f":["ClanIceHellion","Davion","FedCom","FedSuns","FreeRasalhague","Kurita","Liao","LyranAlliance","Marian","Marik","StIvesCompact","Steiner"],"w":["1x Medium Laser","1x SRM 2","1x LRM 5"],"hs":"10 Single"},{"n":"ASN-101","r":"Scout","d":[2,1,0,0],"a":2,"s":3,"o":0,"b":"IF0*,JMPW1","m":[7,11,5],"pv":23,"bv":757,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Mercenaries"],"w":["3x Small Laser","1x Medium Laser","1x SRM 2","1x LRM 5"],"hs":"10 Single"},{"n":"ASN-23","r":"Striker","d":[1,2,0,0],"a":2,"s":3,"o":0,"b":"IF0*","m":[7,11,7],"pv":26,"bv":740,"e":"Clan Invasion","f":["Canopus","Davion","FedSuns","FreeRasalhague","StIvesCompact"],"w":["1x Medium Pulse Laser","1x LRM 5"],"hs":"10 Single"},{"n":"ASN-30","r":"Scout","d":[1,1,0,0],"a":3,"s":2,"o":0,"b":"FLK0*/0*/0*","m":[7,11,7],"pv":23,"bv":925,"e":"Civil War","f":["Canopus","FedCom","Marian","StIvesCompact"],"w":["1x ER Medium Laser","1x LB 5-X AC"],"hs":"10 IS Double"},{"n":"'Servitor'","r":"Striker","d":[3,2,0,0],"a":4,"s":2,"o":0,"b":"MEL","m":[7,11,7],"pv":32,"bv":1019,"e":"Civil War","f":["ComStar","Mercenaries"],"w":["2x Small X-Pulse Laser","1x Medium X-Pulse Laser","2x SRM 2","1x Small Laser"],"hs":"10 IS Double"}]},{"c":"Atlas","t":100,"tech":"IS","v":[{"n":"AS7-D","r":"Juggernaut","d":[5,5,2,0],"a":10,"s":8,"o":0,"b":"AC2/2/-,IF1,LRM1/1/1,REAR1/1/-","m":[3,5,0],"pv":52,"bv":1897,"e":"Star League","f":["FreeRasalhague","Liao","Outworlds","StIvesCompact"],"w":["4x Medium Laser","1x LRM 20","1x SRM 6","1x AC/20"],"hs":"20 Single"},{"n":"AS7-D-DC","r":"Juggernaut","d":[5,5,1,0],"a":10,"s":8,"o":0,"b":"AC2/2/-,IF1,MHQ1","m":[3,5,0],"pv":52,"bv":1858,"e":"Star League","f":["Mercenaries"],"w":["2x Medium Laser","1x LRM 20","1x SRM 6","1x AC/20"],"hs":"20 Single"},{"n":"C","r":"Juggernaut","d":[6,6,2,0],"a":10,"s":8,"o":0,"b":"CASE,IF1,LRM1/1/1,REAR1/1/-","m":[3,5,0],"pv":55,"bv":2340,"e":"Early Succession War","f":["ClanFireMandrill","ClanGoliathScorpion","ClanHellsHorses","ClanSmokeJaguar","ClanStarAdder","ClanWolf","Davion","FedCom","FedSuns","Kurita","WordOfBlake"],"w":["4x Medium Laser","1x LRM 20","1x Streak SRM 6","1x Ultra AC/20"],"hs":"26 Single"},{"n":"C 2","r":"Juggernaut","d":[6,6,4,0],"a":10,"s":8,"o":2,"b":"CASE,FLK1/1/-","m":[3,5,0],"pv":57,"bv":2736,"e":"Early Succession War","f":["StIvesCompact"],"w":["2x ER Large Laser","1x ER PPC","1x Streak SRM 6","2x Medium Pulse Laser","1x LB 20-X AC"],"hs":"20 Clan Double"},{"n":"C 3","r":"Sniper","d":[4,4,4,0],"a":10,"s":8,"o":0,"b":"ARTAC-1,CASE","m":[3,5,0],"pv":62,"bv":2606,"e":"Early Succession War","f":["StIvesCompact"],"w":["2x ER Large Laser","1x Arrow IV","1x Gauss Rifle"],"hs":"17 Clan Double"}]},{"c":"Atlas II","t":100,"tech":"IS","v":[{"n":"AS7-D-H","r":"Juggernaut","d":[4,4,4,0],"a":10,"s":8,"o":2,"b":"CASE,FLK1/1/1,IF1","m":[3,5,0],"pv":52,"bv":2169,"e":"Star League","f":["FedCom"],"w":["2x ER Large Laser","1x LB 10-X AC","1x SRM 6","2x Medium Pulse Laser","1x LRM 20"],"hs":"14 IS Double"},{"n":"AS7-D-H2","r":"Juggernaut","d":[5,5,4,0],"a":10,"s":8,"o":1,"b":"CASE,IF1,LRM1/1/1","m":[3,5,0],"pv":55,"bv":2340,"e":"Star League","f":["Mercenaries"],"w":["1x ER PPC","1x Gauss Rifle","1x SRM 6","2x Medium Pulse Laser","1x LRM 20"],"hs":"13 IS Double"},{"n":"AS7-D-HT","r":"Juggernaut","d":[3,4,3,0],"a":10,"s":8,"o":3,"b":"AC1/1/-,CASE,IF1","m":[3,5,0],"pv":51,"bv":2205,"e":"Star League","f":["ComStar","Mercenaries"],"w":["2x ER Large Laser","1x LRM 20","1x SRM 6","1x AC/20","2x Medium Pulse Laser"],"hs":"11 IS Double"},{"n":"AS7-D-H (Kerensky)","r":"Juggernaut","d":[7,7,5,0],"a":10,"s":8,"o":1,"b":"CASE,ECM,FLK1/1/1,IF1,PRB,RCN","m":[3,5,0],"pv":67,"bv":2777,"e":"Early Succession War","f":["ClanWolf","ComStar","Mercenaries"],"w":["2x ER Large Laser","1x LB 10-X AC","2x SRM 6","2x Medium Pulse Laser","1x LRM 20"],"hs":"19 Clan Double"},{"n":"AS7-D-H (Devlin)","r":"Juggernaut","d":[5,5,4,0],"a":10,"s":5,"o":0,"b":"AECM,AMS,ARM,CASEII,FLK1/1/1,IF1","m":[3,5,0],"pv":55,"bv":2491,"e":"Jihad","f":["ComStar","StIvesCompact"],"w":["2x ER Large Laser","1x LB 10-X AC","2x Medium Pulse Laser","1x Anti-Missile System","1x MML 9"],"hs":"17 Clan Double"}]},{"c":"Atlas III","t":100,"tech":"IS","v":[{"n":"AS7-D2","r":"Juggernaut","d":[7,7,4,0],"a":10,"s":8,"o":0,"b":"AECM,ARM,CASEII,FLK2/2/2","m":[3,5,0],"pv":62,"bv":2890,"e":"Late Republic","f":["Davion","FedSuns","Kurita","StIvesCompact"],"w":["2x Medium X-Pulse Laser","1x HAG/30","1x Streak SRM 6","1x Streak LRM 20"],"hs":"12 IS Double"},{"n":"AS7-D3","r":"Juggernaut","d":[5,5,3,0],"a":10,"s":8,"o":2,"b":"AECM,ARM,CASEII,MEL,RHS,SHLD","m":[3,5,0],"pv":58,"bv":2564,"e":"Dark Age","f":["Davion","FedSuns","Kurita","StIvesCompact"],"w":["4x Medium X-Pulse Laser","1x Rotary AC/2","1x Streak SRM 6","1x Streak LRM 20"],"hs":"12 IS Double"}]},{"c":"Awesome","t":80,"tech":"IS","v":[{"n":"AWS-8Q","r":"Sniper","d":[3,3,3,0],"a":8,"s":6,"o":0,"b":"ENE","m":[3,5,0],"pv":39,"bv":1605,"e":"Star League","f":["Liao","StIvesCompact"],"w":["3x PPC","1x Small Laser"],"hs":"28 Single"},{"n":"AWS-8R","r":"Missile Boat","d":[2,3,2,0],"a":8,"s":6,"o":0,"b":"IF1,LRM1/1/1","m":[3,5,0],"pv":38,"bv":1470,"e":"Star League","f":["Marik","Mercenaries"],"w":["1x Large Laser","2x LRM 15","1x Small Laser"],"hs":"28 Single"},{"n":"AWS-8T","r":"Missile Boat","d":[3,3,2,0],"a":8,"s":6,"o":0,"b":"IF1,LRM1/1/1","m":[3,5,0],"pv":39,"bv":1593,"e":"Early Succession War","f":["Liao","Mercenaries","StIvesCompact"],"w":["2x Large Laser","2x LRM 15","1x Small Laser"],"hs":"23 Single"},{"n":"AWS-8V","r":"Sniper","d":[3,3,2,0],"a":8,"s":6,"o":0,"b":"IF1","m":[3,5,0],"pv":39,"bv":1510,"e":"Late Succession War - LosTech","f":["Mercenaries"],"w":["1x PPC","1x Large Laser","1x LRM 15","1x Small Laser"],"hs":"28 Single"},{"n":"AWS-9M","r":"Brawler","d":[4,4,3,0],"a":8,"s":4,"o":1,"b":"","m":[4,6,0],"pv":41,"bv":1812,"e":"Late Succession War - Renaissance","f":["Canopus","FreeRasalhague","Marian","Marik","StIvesCompact"],"w":["2x Streak SRM 2","3x ER PPC","1x Medium Pulse Laser","1x Small Pulse Laser"],"hs":"20 IS Double"}]},{"c":"Axman","t":65,"tech":"IS","v":[{"n":"AXM-1N","r":"Skirmisher","d":[4,4,0,0],"a":6,"s":3,"o":1,"b":"AC2/2/-,CASE,MEL","m":[4,6,4],"pv":33,"bv":1374,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Liao","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["1x Large Pulse Laser","3x Medium Laser","1x AC/20"],"hs":"10 IS Double"},{"n":"AXM-2N","r":"Skirmisher","d":[3,3,2,0],"a":6,"s":3,"o":1,"b":"CASE,IF1,LRM1/1/1,MEL","m":[4,6,4],"pv":33,"bv":1458,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Marian"],"w":["1x Large Pulse Laser","3x Medium Laser","2x LRM 15"],"hs":"10 IS Double"},{"n":"AXM-3S","r":"Skirmisher","d":[3,3,0,0],"a":6,"s":4,"o":0,"b":"CASE,ECM,FLK1/1/-,MEL","m":[4,6,4],"pv":32,"bv":1649,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Marik","StIvesCompact"],"w":["3x ER Medium Laser","1x LB 20-X AC"],"hs":"10 IS Double"},{"n":"AXM-3Sr","r":"Skirmisher","d":[4,4,0,0],"a":6,"s":4,"o":1,"b":"C3S,CASE,ECM,MEL,MHQ1","m":[4,6,4],"pv":39,"bv":1734,"e":"Jihad","f":["Davion","FedCom","FedSuns","StIvesCompact"],"w":["3x ER Medium Laser","1x Rotary AC/5","1x Medium Pulse Laser"],"hs":"11 IS Double"},{"n":"AXM-4D","r":"Brawler","d":[4,4,0,0],"a":6,"s":3,"o":0,"b":"AC2/2/-,CASE,MEL","m":[4,6,0],"pv":32,"bv":1222,"e":"Jihad","f":["Davion","FedSuns"],"w":["2x Medium Laser","4x Light AC/5"],"hs":"10 Single"}]},{"c":"Banshee","t":95,"tech":"IS","v":[{"n":"BNC-1E","r":"Sniper","d":[2,2,2,0],"a":8,"s":8,"o":1,"b":"","m":[3,5,0],"pv":38,"bv":1458,"e":"Age of War","f":["Mercenaries"],"w":["1x AC/5","1x Primitive Prototype PPC","2x Medium Laser","1x Small Laser"],"hs":"16 Single"},{"n":"BNC-3E","r":"Sniper","d":[2,2,2,0],"a":8,"s":8,"o":0,"b":"","m":[4,6,0],"pv":38,"bv":1422,"e":"Age of War","f":["Davion","FedSuns","Kurita","Liao","Marik","StIvesCompact"],"w":["1x AC/5","1x PPC","1x Small Laser"],"hs":"16 Single"},{"n":"BNC-3M","r":"Brawler","d":[2,2,2,0],"a":8,"s":8,"o":1,"b":"ENE","m":[4,6,0],"pv":39,"bv":1595,"e":"Star League","f":["Canopus","FreeRasalhague","Marik","Mercenaries","Outworlds","StIvesCompact"],"w":["2x PPC","2x Medium Laser","1x Small Laser"],"hs":"16 Single"},{"n":"BNC-3Q","r":"Juggernaut","d":[3,2,0,0],"a":8,"s":8,"o":0,"b":"AC2/2/-","m":[4,6,0],"pv":37,"bv":1394,"e":"Late Succession War - LosTech","f":["Marik"],"w":["1x AC/20","1x Small Laser"],"hs":"12 Single"},{"n":"BNC-3S","r":"Juggernaut","d":[4,4,2,0],"a":8,"s":8,"o":2,"b":"","m":[3,5,0],"pv":45,"bv":1751,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Liao","LyranAlliance","Outworlds","StIvesCompact","Steiner"],"w":["2x PPC","1x AC/10","1x SRM 6","4x Medium Laser","2x Small Laser"],"hs":"21 Single"}]},{"c":"BattleMaster","t":85,"tech":"IS","v":[{"n":"BLR-1G","r":"Brawler","d":[3,3,1,0],"a":8,"s":7,"o":1,"b":"REAR1/1/-","m":[4,6,0],"pv":40,"bv":1519,"e":"Star League","f":["FreeRasalhague","Liao","Marian","StIvesCompact"],"w":["2x Machine Gun","1x PPC","1x SRM 6","6x Medium Laser"],"hs":"18 Single"},{"n":"BLR-1G-DC","r":"Brawler","d":[3,3,1,0],"a":8,"s":7,"o":1,"b":"MHQ1","m":[4,6,0],"pv":41,"bv":1494,"e":"Star League","f":["Mercenaries"],"w":["2x Machine Gun","1x PPC","1x SRM 6","4x Medium Laser"],"hs":"17 Single"},{"n":"BLR-1Gb","r":"Brawler","d":[4,4,2,0],"a":8,"s":7,"o":1,"b":"ENE","m":[4,6,0],"pv":44,"bv":1825,"e":"Star League","f":["ClanWolf","Davion","FedSuns","Kurita","Marik","StIvesCompact"],"w":["2x ER PPC","4x Medium Laser","1x Large Pulse Laser"],"hs":"17 IS Double"},{"n":"BLR-1Gbc","r":"Brawler","d":[3,3,2,0],"a":8,"s":7,"o":2,"b":"ENE,MHQ1","m":[4,6,0],"pv":42,"bv":1825,"e":"Star League","f":["Marik"],"w":["2x ER PPC","4x Medium Laser","1x Large Pulse Laser"],"hs":"14 IS Double"},{"n":"BLR-1Gc","r":"Brawler","d":[4,4,1,0],"a":8,"s":7,"o":0,"b":"MHQ1,REAR1/1/-","m":[4,6,0],"pv":43,"bv":1577,"e":"Star League","f":["Davion","FedSuns","Marik","Mercenaries","StIvesCompact"],"w":["1x PPC","1x SRM 6","6x Medium Laser"],"hs":"17 IS Double"}]},{"c":"Black Hawk","t":50,"tech":"C","v":[{"n":"A","r":"Sniper","d":[3,3,3,0],"a":5,"s":3,"o":1,"b":"AMS,CASE,OMNI","m":[5,8,5],"pv":35,"bv":2422,"e":"Early Succession War","f":["ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER PPC","1x Medium Pulse Laser","2x Anti-Missile System"],"hs":"14 Clan Double"},{"n":"B","r":"Sniper","d":[3,3,2,0],"a":5,"s":3,"o":0,"b":"CASE,OMNI","m":[5,8,5],"pv":32,"bv":1543,"e":"Early Succession War","f":["ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Large Pulse Laser","1x Ultra AC/5","2x Machine Gun","1x ER Small Laser"],"hs":"14 Clan Double"},{"n":"C","r":"Sniper","d":[2,3,2,0],"a":5,"s":3,"o":0,"b":"CASE,OMNI","m":[5,8,5],"pv":31,"bv":1515,"e":"Early Succession War","f":["ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Gauss Rifle","1x SRM 4","1x Small Pulse Laser"],"hs":"14 Clan Double"},{"n":"D","r":"Missile Boat","d":[2,2,2,0],"a":5,"s":3,"o":0,"b":"CASE,FLK0*/0*/0*,IF1,LRM1/1/1,OMNI","m":[5,8,5],"pv":29,"bv":1450,"e":"Early Succession War","f":["ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x LB 5-X AC","1x LRM 20"],"hs":"14 Clan Double"},{"n":"Prime","r":"Skirmisher","d":[5,5,0,0],"a":5,"s":3,"o":4,"b":"ENE,OMNI","m":[5,8,5],"pv":41,"bv":2663,"e":"Early Succession War","f":["ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["12x ER Medium Laser"],"hs":"18 Clan Double"}]},{"c":"Black Hawk (Standard)","t":50,"tech":"C","v":[{"n":"2","r":"Skirmisher","d":[5,4,3,0],"a":5,"s":3,"o":0,"b":"CASE","m":[5,8,5],"pv":38,"bv":2161,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","Davion","FedSuns","Kurita","Liao","StIvesCompact","StarLeague"],"w":["2x ATM 6","2x ER Large Laser"],"hs":"14 Clan Double"},{"n":"3","r":"Skirmisher","d":[5,5,2,0],"a":5,"s":3,"o":0,"b":"ENE","m":[5,8,5],"pv":40,"bv":2317,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","Davion","FedSuns","Kurita","Liao","StIvesCompact","StarLeague"],"w":["4x ER Medium Laser","2x ER Large Laser"],"hs":"22 Clan Double"}]},{"c":"Black Knight","t":75,"tech":"IS","v":[{"n":"BL-6-KNT","r":"Brawler","d":[3,3,1,0],"a":7,"s":6,"o":2,"b":"ENE,PRB,RCN","m":[4,6,0],"pv":39,"bv":1551,"e":"Star League","f":["Canopus","Davion","FedSuns","Kurita","LyranAlliance","Marian","Marik","Outworlds","StIvesCompact","Steiner"],"w":["4x Medium Laser","1x PPC","2x Large Laser","1x Small Laser"],"hs":"20 Single"},{"n":"BL-6b-KNT","r":"Brawler","d":[4,4,1,0],"a":7,"s":6,"o":1,"b":"ENE,PRB,RCN","m":[4,6,0],"pv":42,"bv":1627,"e":"Star League","f":["ClanBloodSpirit","ClanCoyote","ClanGhostBear","ClanGoliathScorpion","ClanNovacat","ClanWolf","Davion","FedSuns","Kurita","Marik","StIvesCompact"],"w":["4x Medium Laser","1x ER PPC","2x Large Pulse Laser","1x Small Laser"],"hs":"16 IS Double"},{"n":"BL-7-KNT","r":"Brawler","d":[3,3,1,0],"a":6,"s":6,"o":2,"b":"ENE","m":[4,6,0],"pv":34,"bv":1443,"e":"Early Succession War","f":["Davion","FedCom","FedSuns","Kurita","LyranAlliance","Marik","Mercenaries","StIvesCompact","Steiner"],"w":["4x Medium Laser","1x PPC","2x Large Laser","1x Small Laser"],"hs":"20 Single"},{"n":"BL-7-KNT-L","r":"Brawler","d":[3,3,0,0],"a":6,"s":6,"o":2,"b":"ENE","m":[4,6,0],"pv":33,"bv":1409,"e":"Early Succession War","f":["Marik","Mercenaries"],"w":["4x Medium Laser","3x Large Laser","1x Small Laser"],"hs":"22 Single"},{"n":"BL-6-KNT (Ian)","r":"Brawler","d":[3,3,1,0],"a":7,"s":6,"o":2,"b":"ENE,MEL,TSM","m":[4,6,0],"pv":38,"bv":1830,"e":"Late Succession War - Renaissance","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["4x Medium Laser","1x PPC","2x Large Laser"],"hs":"15 Single"}]},{"c":"Black Lanner","t":55,"tech":"C","v":[{"n":"A","r":"Skirmisher","d":[3,3,2,0],"a":5,"s":3,"o":1,"b":"ECM,ENE,OMNI,PRB,RCN,TAG","m":[7,11,0],"pv":50,"bv":2308,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder"],"w":["2x Medium Pulse Laser","1x ER PPC","1x TAG"],"hs":"10 Clan Double"},{"n":"B","r":"Missile Boat","d":[2,2,2,0],"a":5,"s":3,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI","m":[7,11,0],"pv":40,"bv":1961,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder"],"w":["2x LRM 20"],"hs":"10 Clan Double"},{"n":"C","r":"Skirmisher","d":[5,5,0,0],"a":5,"s":3,"o":1,"b":"CASE,OMNI","m":[7,11,0],"pv":52,"bv":2523,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder"],"w":["6x ER Medium Laser","1x Streak SRM 6"],"hs":"13 Clan Double"},{"n":"D","r":"Skirmisher","d":[5,4,0,0],"a":5,"s":3,"o":1,"b":"CASE,OMNI,PRB,RCN,SRM2/2","m":[7,11,0],"pv":51,"bv":1809,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder"],"w":["2x Medium Pulse Laser","2x ER Small Laser","4x Machine Gun","2x SRM 6","1x Flamer"],"hs":"10 Clan Double"},{"n":"Prime","r":"Skirmisher","d":[3,3,2,0],"a":5,"s":3,"o":1,"b":"CASE,ECM,IF1,OMNI","m":[7,11,0],"pv":47,"bv":2268,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder"],"w":["2x ER Medium Laser","1x ER Large Laser","1x LRM 10","1x SRM 6"],"hs":"10 Clan Double"}]},{"c":"Blackjack","t":45,"tech":"IS","v":[{"n":"BJ-1X","r":"Skirmisher","d":[3,2,0,0],"a":5,"s":4,"o":0,"b":"ENE,HT1/-/-","m":[5,8,0],"pv":29,"bv":964,"e":"Star League","f":["Davion","FedSuns","Mercenaries"],"w":["4x Medium Laser","4x Flamer"],"hs":"18 Single"},{"n":"BJ-1","r":"Sniper","d":[2,2,0,0],"a":5,"s":4,"o":1,"b":"","m":[4,6,4],"pv":26,"bv":949,"e":"Star League","f":["Davion","FedSuns","Liao","StIvesCompact"],"w":["4x Medium Laser","2x AC/2"],"hs":"11 Single"},{"n":"BJ-1DB","r":"Brawler","d":[3,3,0,0],"a":4,"s":4,"o":0,"b":"ENE","m":[4,6,4],"pv":25,"bv":1015,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Mercenaries"],"w":["2x Large Laser","2x Medium Laser"],"hs":"17 Single"},{"n":"BJ-1DC","r":"Brawler","d":[3,3,0,0],"a":5,"s":4,"o":0,"b":"","m":[4,6,0],"pv":27,"bv":917,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Mercenaries"],"w":["4x Medium Laser","2x AC/2","2x Small Laser"],"hs":"12 Single"},{"n":"BJ-3","r":"Brawler","d":[3,3,2,0],"a":5,"s":4,"o":1,"b":"ENE","m":[4,6,4],"pv":30,"bv":1271,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","StIvesCompact"],"w":["2x PPC","4x Medium Laser"],"hs":"10 IS Double"}]},{"c":"Bombardier","t":65,"tech":"IS","v":[{"n":"BMB-12D","r":"Missile Boat","d":[2,3,2,0],"a":7,"s":3,"o":0,"b":"AMS,CASE,IF2,LRM1/2/2","m":[5,8,0],"pv":39,"bv":1480,"e":"Star League","f":["Kurita","LyranAlliance","Marik","Outworlds","Steiner"],"w":["1x SRM 4","2x LRM 20","1x Anti-Missile System"],"hs":"10 IS Double"},{"n":"BMB-10D","r":"Missile Boat","d":[2,2,2,0],"a":7,"s":5,"o":1,"b":"IF2,LRM1/1/2","m":[4,6,0],"pv":35,"bv":1340,"e":"Early Succession War","f":["Liao","Mercenaries","StIvesCompact"],"w":["1x SRM 4","2x LRM 20","1x Machine Gun"],"hs":"10 Single"},{"n":"BMB-14C","r":"Missile Boat","d":[2,4,4,0],"a":7,"s":3,"o":0,"b":"C3I,CASE,IF2,MHQ2","m":[5,8,0],"pv":47,"bv":1549,"e":"Civil War","f":["Mercenaries"],"w":["2x LRM 20","1x ER Small Laser"],"hs":"10 IS Double"},{"n":"BMB-05A","r":"Missile Boat","d":[1,0,0,0],"a":7,"s":3,"o":0,"b":"AMS,ARTAIS-1,CASE","m":[5,8,0],"pv":39,"bv":1440,"e":"Jihad","f":["Outworlds"],"w":["1x Arrow IV","3x Rocket Launcher 20","1x Small Laser","1x Anti-Missile System"],"hs":"10 IS Double"},{"n":"BMB-14K","r":"Missile Boat","d":[4,3,2,0],"a":7,"s":3,"o":0,"b":"C3S,IF2,LRM-/1/2,MHQ1,SRM3/1","m":[5,8,0],"pv":43,"bv":1249,"e":"Jihad","f":["Kurita"],"w":["3x Machine Gun","1x Machine Gun Array","4x MML 7"],"hs":"10 IS Double"}]},{"c":"Bushwacker","t":55,"tech":"IS","v":[{"n":"BSW-X1","r":"Skirmisher","d":[3,3,2,0],"a":5,"s":3,"o":0,"b":"AC1/1/-,CASE,IF1","m":[5,8,0],"pv":33,"bv":1223,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","StIvesCompact"],"w":["2x LRM 5","1x AC/10","2x Machine Gun","1x ER Large Laser"],"hs":"11 IS Double"},{"n":"BSW-X2","r":"Skirmisher","d":[4,3,1,0],"a":5,"s":3,"o":0,"b":"AC1/1/-,CASE,IF1","m":[5,8,0],"pv":33,"bv":1193,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","StIvesCompact","StarLeague"],"w":["3x LRM 5","1x AC/10","2x Machine Gun","2x Medium Pulse Laser"],"hs":"10 IS Double"},{"n":"BSW-S2","r":"Sniper","d":[3,3,2,0],"a":5,"s":3,"o":0,"b":"AMS,CASE,FLK1/1/1,SRM1/1","m":[5,8,0],"pv":33,"bv":1293,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","StIvesCompact"],"w":["2x SRM 4","1x LB 10-X AC","1x Anti-Missile System","1x ER Large Laser"],"hs":"11 IS Double"},{"n":"BSW-L1","r":"Skirmisher","d":[3,3,1,0],"a":6,"s":3,"o":0,"b":"CASE,FLK1/1/-","m":[5,8,0],"pv":33,"bv":1513,"e":"Civil War","f":["FedCom"],"w":["1x LB 20-X AC","1x ER Large Laser"],"hs":"10 IS Double"},{"n":"BSW-S2r","r":"Skirmisher","d":[3,3,1,0],"a":5,"s":3,"o":0,"b":"AMS,CASE,FLK1/1/1","m":[5,8,0],"pv":32,"bv":1339,"e":"Jihad","f":["Davion","FedCom","FedSuns","StIvesCompact"],"w":["1x SRM 4","1x LB 10-X AC","1x Anti-Missile System","1x Plasma Rifle"],"hs":"11 IS Double"}]},{"c":"Cataphract","t":70,"tech":"IS","v":[{"n":"CTF-0X","r":"Sniper","d":[2,3,2,0],"a":6,"s":6,"o":0,"b":"ECM,LPRB,RCN,RSD1","m":[4,6,0],"pv":38,"bv":1258,"e":"Late Succession War - Renaissance","f":["Mercenaries"],"w":["2x Medium Laser","1x PPC","1x AC/5"],"hs":"14 Single"},{"n":"CTF-1X","r":"Brawler","d":[3,3,1,0],"a":6,"s":6,"o":0,"b":"AC1/1/-,REAR1/1/-","m":[4,6,0],"pv":33,"bv":1316,"e":"Late Succession War - Renaissance","f":["Canopus","Davion","FedCom","FedSuns","FreeRasalhague","Mercenaries","StIvesCompact"],"w":["4x Medium Laser","1x PPC","1x AC/10"],"hs":"16 Single"},{"n":"CTF-2X","r":"Brawler","d":[3,3,0,0],"a":7,"s":6,"o":1,"b":"","m":[4,6,0],"pv":35,"bv":1344,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","FreeRasalhague","Mercenaries","StIvesCompact"],"w":["1x SRM 4","1x Large Laser","2x Medium Laser","1x AC/10"],"hs":"14 Single"},{"n":"CTF-4X","r":"Sniper","d":[2,3,2,0],"a":7,"s":6,"o":0,"b":"AC1/1/1,IF0*","m":[3,5,0],"pv":35,"bv":1216,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Mercenaries","StIvesCompact"],"w":["2x AC/5","1x Large Laser","1x LRM 5"],"hs":"16 Single"},{"n":"CTF-2X (George)","r":"Brawler","d":[3,3,1,0],"a":7,"s":6,"o":1,"b":"","m":[4,6,0],"pv":36,"bv":1311,"e":"Late Succession War - Renaissance","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["1x SRM 4","1x Prototype ER Large Laser","2x Medium Laser","1x AC/10"],"hs":"14 Single"}]},{"c":"Catapult","t":65,"tech":"IS","v":[{"n":"CPLT-C1","r":"Missile Boat","d":[2,3,2,0],"a":5,"s":5,"o":1,"b":"IF1,LRM1/1/1","m":[4,6,4],"pv":32,"bv":1399,"e":"Age of War","f":["ClanWolf","Kurita","Liao","Marik","StIvesCompact"],"w":["2x LRM 15","4x Medium Laser"],"hs":"15 Single"},{"n":"CPLT-A1","r":"Missile Boat","d":[1,2,2,0],"a":6,"s":5,"o":0,"b":"IF2,LRM1/2/2","m":[4,6,4],"pv":31,"bv":1285,"e":"Age of War","f":["Kurita","Marik","Mercenaries"],"w":["2x LRM 15"],"hs":"15 Single"},{"n":"CPLT-C4","r":"Missile Boat","d":[2,2,2,0],"a":5,"s":5,"o":1,"b":"IF2,LRM1/2/2,OVL","m":[4,6,4],"pv":31,"bv":1358,"e":"Age of War","f":["FreeRasalhague","Mercenaries","Outworlds"],"w":["2x LRM 20","2x Small Laser"],"hs":"10 Single"},{"n":"CPLT-K2","r":"Sniper","d":[3,3,2,0],"a":6,"s":5,"o":0,"b":"","m":[4,6,0],"pv":32,"bv":1319,"e":"Star League","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x PPC","2x Medium Laser","2x Machine Gun"],"hs":"20 Single"},{"n":"CPLT-C1b","r":"Missile Boat","d":[3,4,2,0],"a":6,"s":5,"o":0,"b":"CASE,IF2,LRM1/2/2","m":[4,6,4],"pv":37,"bv":1570,"e":"Star League","f":["ClanFireMandrill","ClanWolverine","Kurita","Liao","Mercenaries","StIvesCompact","WordOfBlake"],"w":["2x LRM 15","4x Medium Laser"],"hs":"12 IS Double"}]},{"c":"Catapult II","t":70,"tech":"IS","v":[{"n":"CPLT-L7","r":"Missile Boat","d":[2,2,3,0],"a":6,"s":3,"o":2,"b":"IF2,LRM1/1/2,TSEMP2","m":[4,6,4],"pv":42,"bv":2574,"e":"Dark Age","f":["StIvesCompact"],"w":["2x LRM 20","2x TSEMP Cannon","2x ER Medium Laser"],"hs":"10 IS Double"},{"n":"CPLT-L7L","r":"Skirmisher","d":[3,3,1,0],"a":6,"s":3,"o":1,"b":"FR,HT1/1/-,IF1","m":[4,6,4],"pv":34,"bv":1656,"e":"Dark Age","f":["StIvesCompact"],"w":["2x MML 9","2x Plasma Rifle"],"hs":"10 IS Double"}]},{"c":"Cauldron-Born","t":65,"tech":"C","v":[{"n":"A","r":"Skirmisher","d":[4,4,2,0],"a":6,"s":4,"o":2,"b":"CASE,OMNI,REAR1/1/-","m":[5,8,0],"pv":41,"bv":2429,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","Kurita"],"w":["2x ER Large Laser","1x Flamer","2x Machine Gun","1x Medium Pulse Laser","3x ER Medium Laser","1x Ultra AC/20"],"hs":"13 Clan Double"},{"n":"B","r":"Sniper","d":[4,4,3,0],"a":6,"s":4,"o":3,"b":"ENE,OMNI,OVL,PRB,RCN,TAG","m":[5,8,0],"pv":47,"bv":2535,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","Kurita"],"w":["2x ER PPC","2x Large Pulse Laser","2x Medium Pulse Laser","1x TAG"],"hs":"13 Clan Double"},{"n":"C","r":"Missile Boat","d":[4,4,3,0],"a":6,"s":4,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI,SRM2/2","m":[5,8,0],"pv":43,"bv":1831,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","Kurita"],"w":["2x SRM 6","2x Ultra AC/2","2x LRM 15"],"hs":"13 Clan Double"},{"n":"Prime","r":"Skirmisher","d":[3,4,3,0],"a":6,"s":4,"o":0,"b":"CASE,FLK0*/0*/0*,IF1,OMNI","m":[5,8,0],"pv":41,"bv":1952,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","Kurita"],"w":["1x LB 5-X AC","1x Gauss Rifle","1x LRM 10","1x ER Medium Laser","1x SRM 2"],"hs":"13 Clan Double"},{"n":"(Samantha)","r":"Skirmisher","d":[4,4,3,0],"a":6,"s":4,"o":2,"b":"CASE,IF1,OMNI","m":[5,8,0],"pv":43,"bv":2372,"e":"Clan Invasion","f":["ClanSmokeJaguar","ComStar","Mercenaries"],"w":["1x Ultra AC/20","1x ER PPC","1x ER Small Laser","3x LRM 10"],"hs":"13 Clan Double"}]},{"c":"Centurion","t":50,"tech":"IS","v":[{"n":"CN9-A","r":"Brawler","d":[2,3,1,0],"a":5,"s":4,"o":0,"b":"AC1/1/-,IF1,REAR1/1/-","m":[4,6,0],"pv":28,"bv":945,"e":"Early Succession War","f":["Davion","FedCom","FedSuns","Liao","LyranAlliance","Marik","Mercenaries","StIvesCompact","Steiner"],"w":["1x AC/10","1x LRM 10","2x Medium Laser"],"hs":"10 Single"},{"n":"CN9-AH","r":"Juggernaut","d":[3,3,1,0],"a":5,"s":4,"o":0,"b":"AC2/2/-,IF1","m":[4,6,0],"pv":29,"bv":945,"e":"Early Succession War","f":["Davion","FedSuns","Liao","Mercenaries","StIvesCompact"],"w":["1x AC/20","1x LRM 10"],"hs":"10 Single"},{"n":"CN9-AL","r":"Brawler","d":[2,2,1,0],"a":6,"s":4,"o":0,"b":"IF1,REAR1/1/-","m":[4,6,0],"pv":28,"bv":1057,"e":"Late Succession War - LosTech","f":["Davion","FedSuns","Liao","Mercenaries","StIvesCompact"],"w":["1x Large Laser","1x Small Laser","1x LRM 10","2x Medium Laser"],"hs":"16 Single"},{"n":"CN9-YLW 'Yen Lo Wang'","r":"Juggernaut","d":[3,3,0,0],"a":5,"s":4,"o":0,"b":"AC2/2/-,MEL,REAR1/1/-","m":[4,6,0],"pv":27,"bv":957,"e":"Late Succession War - Renaissance","f":["ComStar","Mercenaries"],"w":["1x AC/20","2x Medium Laser"],"hs":"10 Single"},{"n":"CN9-D","r":"Skirmisher","d":[2,2,2,0],"a":5,"s":2,"o":0,"b":"CASE,FLK1/1/1,IF1,REAR1/1/-","m":[6,9,0],"pv":28,"bv":1130,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Liao","LyranAlliance","Marik","Mercenaries","StIvesCompact","Steiner"],"w":["1x LB 10-X AC","1x LRM 10","2x Medium Laser"],"hs":"10 Single"}]},{"c":"Champion","t":60,"tech":"IS","v":[{"n":"CHP-1N","r":"Skirmisher","d":[3,3,1,0],"a":5,"s":5,"o":0,"b":"FLK1/1/1","m":[5,8,0],"pv":34,"bv":1233,"e":"Star League","f":["ClanBloodSpirit","ClanCoyote","ClanGhostBear","ClanHellsHorses","Davion","FedCom","FedSuns","Kurita","Mercenaries","StIvesCompact"],"w":["1x SRM 6","2x Medium Laser","1x LB 10-X AC","2x Small Laser"],"hs":"10 Single"},{"n":"CHP-1N2","r":"Skirmisher","d":[4,3,1,0],"a":5,"s":5,"o":0,"b":"FLK1/1/1","m":[5,8,0],"pv":35,"bv":1233,"e":"Star League","f":["ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanIceHellion","Liao","Mercenaries","StIvesCompact"],"w":["1x SRM 6","2x Medium Laser","1x LB 10-X AC","2x Small Laser"],"hs":"10 IS Double"},{"n":"CHP-1Nb","r":"Sniper","d":[3,3,3,0],"a":5,"s":5,"o":0,"b":"","m":[5,8,0],"pv":36,"bv":1632,"e":"Star League","f":["ClanStarAdder","Mercenaries"],"w":["1x ER PPC","1x Gauss Rifle"],"hs":"10 IS Double"},{"n":"CHP-2N","r":"Skirmisher","d":[3,3,0,0],"a":4,"s":5,"o":0,"b":"","m":[5,8,0],"pv":30,"bv":1116,"e":"Early Succession War","f":["Liao","Mercenaries","StIvesCompact"],"w":["1x SRM 6","2x Medium Laser","1x AC/10","2x Small Laser"],"hs":"10 Single"},{"n":"C","r":"Skirmisher","d":[4,4,1,0],"a":6,"s":3,"o":2,"b":"CASE,FLK1/1/1","m":[5,8,5],"pv":40,"bv":2191,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanHellsHorses"],"w":["2x ER Medium Laser","2x Medium Pulse Laser","1x SRM 6","1x LB 10-X AC","2x Small Pulse Laser"],"hs":"10 Clan Double"}]},{"c":"Charger","t":80,"tech":"IS","v":[{"n":"CGR-1A1","r":"Scout","d":[2,0,0,0],"a":5,"s":6,"o":0,"b":"ENE","m":[5,8,0],"pv":18,"bv":981,"e":"Star League","f":["FedCom","FreeRasalhague","Kurita","LyranAlliance","Marian","Marik","Outworlds","StIvesCompact","Steiner"],"w":["5x Small Laser"],"hs":"10 Single"},{"n":"CGR-1L","r":"Skirmisher","d":[2,2,0,0],"a":3,"s":6,"o":0,"b":"ENE","m":[5,8,0],"pv":26,"bv":980,"e":"Late Succession War - Renaissance","f":["Mercenaries"],"w":["1x Large Laser","2x Medium Laser"],"hs":"10 Single"},{"n":"CGR-1A5","r":"Juggernaut","d":[4,3,0,0],"a":8,"s":6,"o":1,"b":"AC2/2/-,SRM1/1","m":[4,6,0],"pv":38,"bv":1468,"e":"Late Succession War - Renaissance","f":["Liao","Mercenaries","StIvesCompact"],"w":["2x SRM 6","1x AC/20","1x Medium Laser","1x Small Laser"],"hs":"13 Single"},{"n":"CGR-SB 'Challenger'","r":"Juggernaut","d":[4,4,0,0],"a":8,"s":6,"o":0,"b":"ENE","m":[3,5,0],"pv":39,"bv":1604,"e":"Late Succession War - Renaissance","f":["FedCom","Mercenaries","StIvesCompact"],"w":["4x Large Laser","1x Medium Laser"],"hs":"28 Single"},{"n":"CGR-1A9","r":"Skirmisher","d":[3,4,2,0],"a":5,"s":6,"o":0,"b":"IF1,LRM1/1/1","m":[4,6,4],"pv":35,"bv":1397,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Outworlds","Steiner"],"w":["4x Medium Laser","1x LRM 20","1x Small Laser"],"hs":"22 Single"}]},{"c":"Cicada","t":40,"tech":"IS","v":[{"n":"CDA-2A","r":"Scout","d":[2,1,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[8,12,0],"pv":22,"bv":659,"e":"Star League","f":["Kurita","Liao","Marik","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x Small Laser"],"hs":"10 Single"},{"n":"CDA-2B","r":"Scout","d":[2,1,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[8,12,0],"pv":22,"bv":626,"e":"Early Succession War","f":["Mercenaries"],"w":["2x Medium Laser","1x Flamer"],"hs":"10 Single"},{"n":"CDA-3C","r":"Scout","d":[2,1,1,0],"a":2,"s":3,"o":0,"b":"","m":[7,11,0],"pv":22,"bv":771,"e":"Early Succession War","f":["Mercenaries"],"w":["2x Machine Gun","1x PPC"],"hs":"11 Single"},{"n":"CDA-3M","r":"Striker","d":[2,2,1,0],"a":2,"s":2,"o":0,"b":"CASE","m":[8,12,0],"pv":25,"bv":812,"e":"Late Succession War - Renaissance","f":["Liao","Marik","StIvesCompact"],"w":["2x Medium Laser","1x Ultra AC/5","1x Small Pulse Laser"],"hs":"10 Single"},{"n":"CDA-3F","r":"Striker","d":[2,2,1,0],"a":4,"s":2,"o":0,"b":"ENE","m":[8,12,8],"pv":32,"bv":1329,"e":"Clan Invasion","f":["Kurita","Liao","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x ER PPC"],"hs":"10 IS Double"}]},{"c":"Clint","t":40,"tech":"IS","v":[{"n":"CLNT-1-2R","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"AC1/1/-","m":[6,9,0],"pv":19,"bv":707,"e":"Star League","f":["Davion","FedSuns","Mercenaries"],"w":["1x AC/10","1x Medium Laser"],"hs":"10 Single"},{"n":"CLNT-2-3T","r":"Striker","d":[2,2,1,0],"a":2,"s":3,"o":0,"b":"","m":[6,9,6],"pv":21,"bv":770,"e":"Star League","f":["Canopus","Davion","FedSuns","FreeRasalhague","Liao","Outworlds","StIvesCompact"],"w":["1x AC/5","2x Medium Laser"],"hs":"10 Single"},{"n":"CLNT-2-4T","r":"Sniper","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"","m":[6,9,0],"pv":16,"bv":619,"e":"Star League","f":["Davion","FedSuns","Mercenaries"],"w":["2x AC/2","1x Medium Laser"],"hs":"10 Single"},{"n":"CLNT-2-3T (Denton)","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[6,9,6],"pv":20,"bv":873,"e":"Late Succession War - Renaissance","f":["ComStar","FedCom","Mercenaries"],"w":["1x Large Laser","2x Medium Laser"],"hs":"14 Single"},{"n":"CLNT-2-3U","r":"Striker","d":[2,2,1,0],"a":2,"s":3,"o":1,"b":"ENE","m":[6,9,6],"pv":22,"bv":1081,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","FreeRasalhague","Liao","StIvesCompact"],"w":["1x ER PPC","2x Medium Pulse Laser"],"hs":"10 IS Double"}]},{"c":"Clint IIC","t":40,"tech":"C","v":[{"n":"2","r":"Striker","d":[4,4,0,0],"a":4,"s":2,"o":0,"b":"ECM,ENE,JMPS1","m":[6,9,8],"pv":40,"bv":1890,"e":"Jihad","f":["ClanSteelViper"],"w":["5x Medium Pulse Laser"],"hs":"10 Clan Double"},{"n":"2L 'Leia'","r":"Striker","d":[4,3,0,0],"a":4,"s":2,"o":1,"b":"BRA,ENE","m":[6,9,0],"pv":29,"bv":1497,"e":"Dark Age","f":["ComStar"],"w":["1x Medium Re-engineered Laser","1x Large VSP Laser","2x ER Medium Laser"],"hs":"10 Clan Double"}]},{"c":"Commando","t":25,"tech":"IS","v":[{"n":"COM-1A","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[5,8,0],"pv":13,"bv":475,"e":"Age of War","f":["FedCom","Mercenaries"],"w":["1x Large Laser"],"hs":"10 Single"},{"n":"COM-1D","r":"Striker","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"","m":[6,9,0],"pv":17,"bv":558,"e":"Age of War","f":["FedCom","Mercenaries"],"w":["1x Large Laser","1x SRM 6"],"hs":"10 Single"},{"n":"COM-2D","r":"Striker","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"SRM1/1","m":[6,9,0],"pv":17,"bv":541,"e":"Age of War","f":["ClanGoliathScorpion","ClanSmokeJaguar","FedCom","Liao","LyranAlliance","StIvesCompact","Steiner"],"w":["1x Medium Laser","1x SRM 4","1x SRM 6"],"hs":"10 Single"},{"n":"COM-1B","r":"Striker","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"","m":[6,9,0],"pv":17,"bv":616,"e":"Late Succession War - LosTech","f":["FedCom","Mercenaries"],"w":["1x Medium Laser","1x Large Laser","1x SRM 2"],"hs":"10 Single"},{"n":"COM-7X","r":"Striker","d":[3,3,0,0],"a":2,"s":2,"o":0,"b":"","m":[6,9,0],"pv":21,"bv":623,"e":"Late Succession War - LosTech","f":["Mercenaries","StIvesCompact"],"w":["3x Medium Laser","1x SRM 6"],"hs":"10 Single"}]},{"c":"Crab","t":50,"tech":"IS","v":[{"n":"CRB-27","r":"Skirmisher","d":[3,2,0,0],"a":5,"s":4,"o":1,"b":"ENE","m":[5,8,0],"pv":29,"bv":1198,"e":"Star League","f":["Davion","FedCom","FedSuns","Kurita","LyranAlliance","Marik","Steiner"],"w":["2x Large Laser","1x Medium Laser","1x Small Laser"],"hs":"16 Single"},{"n":"CRB-27b","r":"Sniper","d":[3,3,2,0],"a":5,"s":4,"o":0,"b":"ENE","m":[5,8,0],"pv":33,"bv":1308,"e":"Star League","f":["ClanDiamondShark","ClanJadeFalcon","ClanNovacat","ClanWolf","Kurita","LyranAlliance","Marik","StIvesCompact","Steiner"],"w":["2x ER Large Laser","1x Medium Laser","1x Small Laser"],"hs":"16 IS Double"},{"n":"CRB-20","r":"Skirmisher","d":[3,2,0,0],"a":5,"s":4,"o":1,"b":"ENE","m":[5,8,0],"pv":29,"bv":1143,"e":"Early Succession War","f":["Liao","Mercenaries","StIvesCompact"],"w":["2x Large Laser","1x Medium Laser","1x Small Laser"],"hs":"16 Single"},{"n":"CRB-C","r":"Skirmisher","d":[2,2,0,0],"a":5,"s":4,"o":0,"b":"C3S,ENE,MHQ1","m":[5,8,0],"pv":30,"bv":1135,"e":"Clan Invasion","f":["Kurita","Mercenaries"],"w":["2x Large Laser","1x Small Laser"],"hs":"16 Single"},{"n":"CRB-30","r":"Sniper","d":[3,3,2,0],"a":5,"s":2,"o":0,"b":"C3I,ECM,ENE,MHQ2","m":[5,8,0],"pv":36,"bv":1509,"e":"Clan Invasion","f":["LyranAlliance","Mercenaries","Steiner"],"w":["2x ER PPC","1x ER Medium Laser","1x ER Small Laser"],"hs":"14 IS Double"}]},{"c":"Crusader","t":65,"tech":"IS","v":[{"n":"CRD-2R","r":"Missile Boat","d":[4,4,2,0],"a":6,"s":5,"o":1,"b":"CASE,IF1","m":[4,6,0],"pv":37,"bv":1533,"e":"Star League","f":["ClanHellsHorses","ClanWolf","Davion","FedSuns","Kurita","Marik","StIvesCompact"],"w":["4x Streak SRM 2","2x LRM 15","2x Medium Laser","2x Machine Gun"],"hs":"10 IS Double"},{"n":"CRD-3R","r":"Missile Boat","d":[2,2,2,0],"a":6,"s":5,"o":2,"b":"IF1","m":[4,6,0],"pv":32,"bv":1317,"e":"Star League","f":["Liao","Marian","Marik","StIvesCompact"],"w":["2x SRM 6","2x LRM 15","2x Medium Laser","2x Machine Gun"],"hs":"10 Single"},{"n":"CRD-3L","r":"Missile Boat","d":[2,3,2,0],"a":6,"s":5,"o":1,"b":"IF1","m":[4,6,4],"pv":34,"bv":1297,"e":"Star League","f":["Mercenaries"],"w":["2x SRM 4","2x LRM 10","2x Medium Laser","2x Machine Gun"],"hs":"12 Single"},{"n":"CRD-3D","r":"Missile Boat","d":[3,3,2,0],"a":6,"s":5,"o":1,"b":"IF1,LRM1/1/1","m":[4,6,0],"pv":34,"bv":1338,"e":"Star League","f":["Davion","FedSuns"],"w":["2x SRM 4","2x LRM 15","2x Medium Laser"],"hs":"14 Single"},{"n":"CRD-3K","r":"Missile Boat","d":[3,3,2,0],"a":6,"s":5,"o":1,"b":"IF1,LRM1/1/1,SRM1/1","m":[4,6,0],"pv":34,"bv":1290,"e":"Star League","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x SRM 6","2x LRM 10","2x Medium Laser"],"hs":"16 Single"}]},{"c":"Cyclops","t":90,"tech":"IS","v":[{"n":"CP-10-Z","r":"Juggernaut","d":[3,3,1,0],"a":5,"s":7,"o":2,"b":"AC1/1/-,IF1","m":[4,6,0],"pv":34,"bv":1317,"e":"Star League","f":["Davion","FedSuns","Kurita","Liao","Mercenaries","Outworlds","StIvesCompact"],"w":["2x Medium Laser","1x LRM 10","1x AC/20","1x SRM 4"],"hs":"12 Single"},{"n":"CP-10-HQ","r":"Juggernaut","d":[2,3,1,0],"a":5,"s":7,"o":0,"b":"IF1","m":[4,6,0],"pv":32,"bv":1113,"e":"Star League","f":["Liao","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x LRM 10","1x SRM 4"],"hs":"14 Single"},{"n":"CP-10-Q","r":"Missile Boat","d":[3,3,2,0],"a":9,"s":7,"o":1,"b":"IF1,LRM1/1/1","m":[4,6,0],"pv":44,"bv":1584,"e":"Early Succession War","f":["Canopus","FreeRasalhague","Liao","StIvesCompact"],"w":["3x Medium Laser","2x LRM 10","1x SRM 4"],"hs":"14 Single"},{"n":"CP-11-A","r":"Sniper","d":[4,4,3,0],"a":5,"s":7,"o":0,"b":"IF1","m":[4,6,0],"pv":38,"bv":1547,"e":"Late Succession War - Renaissance","f":["FreeRasalhague","Liao","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x LRM 10","1x Gauss Rifle","1x SRM 4"],"hs":"12 Single"},{"n":"CP-11-A-DC","r":"Sniper","d":[3,4,2,0],"a":5,"s":7,"o":0,"b":"IF1,MHQ1","m":[4,6,0],"pv":37,"bv":1507,"e":"Late Succession War - Renaissance","f":["Mercenaries"],"w":["2x Medium Laser","1x LRM 10","1x Gauss Rifle","1x SRM 4"],"hs":"11 Single"}]},{"c":"Daishi","t":100,"tech":"C","v":[{"n":"A","r":"Juggernaut","d":[7,8,5,0],"a":10,"s":5,"o":0,"b":"AMS,CASE,OMNI","m":[3,5,0],"pv":59,"bv":2855,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanSmokeJaguar","ClanWolf","Kurita","Liao","StIvesCompact","StarLeague"],"w":["1x Gauss Rifle","3x Large Pulse Laser","2x Streak SRM 6","1x Anti-Missile System"],"hs":"21 Clan Double"},{"n":"B","r":"Sniper","d":[5,5,4,0],"a":10,"s":5,"o":2,"b":"CASE,FLK0*/0*/0*,OMNI,OVL","m":[3,5,0],"pv":51,"bv":2609,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanSmokeJaguar","ClanWolf","Kurita","Liao","StIvesCompact","StarLeague"],"w":["2x ER PPC","2x Medium Pulse Laser","1x LB 10-X AC","4x Ultra AC/2","1x ER Small Laser"],"hs":"15 Clan Double"},{"n":"Prime","r":"Juggernaut","d":[6,6,4,0],"a":10,"s":5,"o":4,"b":"CASE,IF0*,OMNI,OVL","m":[3,5,0],"pv":56,"bv":2712,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanSmokeJaguar","ClanWolf","Kurita","Liao","StIvesCompact","StarLeague"],"w":["4x ER Large Laser","2x Ultra AC/5","4x Medium Pulse Laser","1x LRM 10"],"hs":"22 Clan Double"},{"n":"W","r":"Juggernaut","d":[8,8,4,0],"a":10,"s":5,"o":0,"b":"CASE,IF1,LRM1/1/1,OMNI","m":[3,5,0],"pv":59,"bv":2951,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanWolf","Kurita","Liao","StIvesCompact","StarLeague"],"w":["1x Gauss Rifle","1x ER Large Laser","1x LRM 20","1x Ultra AC/20","2x Medium Pulse Laser","1x ER Small Laser"],"hs":"20 Clan Double"},{"n":"'Widowmaker'","r":"Juggernaut","d":[7,7,6,0],"a":10,"s":5,"o":3,"b":"CASE,OMNI","m":[3,5,0],"pv":59,"bv":3041,"e":"Clan Invasion","f":["ClanDiamondShark","ClanHellsHorses","ClanWolf","Kurita","Liao","StIvesCompact","StarLeague"],"w":["2x Large Pulse Laser","2x ER PPC","1x Ultra AC/20","2x ER Medium Laser","1x ER Small Laser"],"hs":"25 Clan Double"}]},{"c":"Dasher","t":20,"tech":"C","v":[{"n":"A","r":"Scout","d":[1,1,0,0],"a":1,"s":1,"o":0,"b":"AMS,CASE,OMNI,PRB,RCN,TAG","m":[10,15,0],"pv":20,"bv":639,"e":"Early Succession War","f":["ClanCoyote","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanStarAdder","Liao","StIvesCompact"],"w":["1x Anti-Missile System","1x TAG","1x Streak SRM 4"],"hs":"10 Clan Double"},{"n":"B","r":"Striker","d":[2,2,0,0],"a":1,"s":1,"o":0,"b":"CASE,ECM,OMNI","m":[10,15,0],"pv":24,"bv":1064,"e":"Early Succession War","f":["ClanCoyote","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanStarAdder","Liao","StIvesCompact"],"w":["2x Medium Pulse Laser","2x Machine Gun"],"hs":"10 Clan Double"},{"n":"C","r":"Missile Boat","d":[1,1,1,0],"a":1,"s":1,"o":0,"b":"AMS,CASE,IF1,OMNI","m":[10,15,0],"pv":19,"bv":741,"e":"Early Succession War","f":["ClanCoyote","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanStarAdder","Liao","StIvesCompact"],"w":["2x LRM 5","1x Anti-Missile System"],"hs":"10 Clan Double"},{"n":"D","r":"Striker","d":[4,3,0,0],"a":1,"s":1,"o":1,"b":"ENE,OMNI","m":[10,15,0],"pv":30,"bv":2307,"e":"Early Succession War","f":["ClanCoyote","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanStarAdder","Liao","StIvesCompact"],"w":["5x ER Medium Laser","1x Flamer"],"hs":"10 Clan Double"},{"n":"Prime","r":"Striker","d":[3,3,0,0],"a":1,"s":1,"o":0,"b":"CASE,OMNI,SRM1/1","m":[10,15,0],"pv":28,"bv":1251,"e":"Early Succession War","f":["ClanCoyote","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanStarAdder","Liao","StIvesCompact"],"w":["2x ER Medium Laser","1x SRM 6","1x SRM 4"],"hs":"10 Clan Double"}]},{"c":"Dasher II","t":40,"tech":"C","v":[{"n":"2","r":"Striker","d":[3,3,0,0],"a":4,"s":2,"o":2,"b":"ENE","m":[10,15,0],"pv":44,"bv":2239,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","StIvesCompact"],"w":["6x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"3","r":"Striker","d":[2,2,2,0],"a":5,"s":2,"o":0,"b":"ENE,MEL","m":[8,12,0],"pv":37,"bv":1496,"e":"Dark Age","f":["StIvesCompact"],"w":["1x ER PPC"],"hs":"10 Clan Double"},{"n":"4","r":"Striker","d":[3,2,2,0],"a":4,"s":2,"o":1,"b":"CASE,CR,IF1,JMPS1,MEL,TSM","m":[7,11,8],"pv":36,"bv":1749,"e":"Dark Age","f":["ClanDiamondShark","ClanHellsHorses","StIvesCompact"],"w":["1x ER Small Laser","1x Micro Pulse Laser","1x ER Large Laser","1x ER Medium Laser","2x LRM 5"],"hs":"10 IS Double"}]},{"c":"Dervish","t":55,"tech":"IS","v":[{"n":"DV-1S","r":"Missile Boat","d":[1,2,2,0],"a":4,"s":5,"o":0,"b":"IF1,LRM1/1/1","m":[4,6,3],"pv":25,"bv":864,"e":"Age of War","f":["Davion","FedCom","FedSuns","Kurita","Marik","Mercenaries","StIvesCompact"],"w":["2x SRM 2","2x LRM 10"],"hs":"10 Single"},{"n":"DV-6M","r":"Missile Boat","d":[2,2,2,0],"a":4,"s":5,"o":1,"b":"IF1","m":[5,8,5],"pv":30,"bv":1146,"e":"Age of War","f":["ClanBloodSpirit","Davion","FedSuns","Liao","Marik","StIvesCompact"],"w":["2x Medium Laser","2x SRM 2","2x LRM 10"],"hs":"10 Single"},{"n":"DV-7D","r":"Missile Boat","d":[3,3,2,0],"a":5,"s":5,"o":0,"b":"CASE,IF1,LRM1/1/1","m":[5,8,5],"pv":36,"bv":1412,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Liao","StIvesCompact"],"w":["2x Medium Laser","2x Streak SRM 2","2x LRM 10"],"hs":"10 IS Double"},{"n":"DV-8D","r":"Missile Boat","d":[3,3,3,0],"a":6,"s":3,"o":2,"b":"CASE,IF2","m":[5,8,5],"pv":39,"bv":1765,"e":"Civil War","f":["Davion","FedSuns","StIvesCompact"],"w":["4x ER Medium Laser","2x LRM 15"],"hs":"10 IS Double"},{"n":"DV-9D","r":"Missile Boat","d":[4,3,2,0],"a":6,"s":3,"o":1,"b":"CASE,IF1","m":[5,8,5],"pv":38,"bv":1518,"e":"Jihad","f":["Davion","FedSuns","StIvesCompact"],"w":["4x ER Medium Laser","4x MML 5"],"hs":"11 IS Double"}]},{"c":"Devastator","t":100,"tech":"IS","v":[{"n":"DVS-2-EC","r":"Sniper","d":[7,7,6,0],"a":10,"s":4,"o":0,"b":"CASE","m":[3,5,0],"pv":56,"bv":2859,"e":"Early Succession War","f":["ClanSmokeJaguar","Mercenaries"],"w":["2x Improved Gauss Rifle","2x Enhanced PPC","2x ER Medium Laser"],"hs":"20 Clan Double"},{"n":"DVS-1D","r":"Juggernaut","d":[3,3,0,0],"a":10,"s":8,"o":3,"b":"AC1/1/-,REAR1/1/-","m":[3,5,0],"pv":45,"bv":1858,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns"],"w":["2x AC/10","2x Large Laser","4x Medium Laser"],"hs":"15 Single"},{"n":"DVS-2","r":"Juggernaut","d":[6,7,5,0],"a":10,"s":4,"o":0,"b":"REAR1/1/-","m":[3,5,0],"pv":54,"bv":2481,"e":"Late Succession War - Renaissance","f":["ClanSmokeJaguar","Davion","FedCom","FedSuns","Liao","StIvesCompact"],"w":["2x Gauss Rifle","2x PPC","4x Medium Laser"],"hs":"14 IS Double"},{"n":"DVS-3","r":"Sniper","d":[4,5,5,0],"a":10,"s":4,"o":0,"b":"REAR1/1/-","m":[3,5,0],"pv":48,"bv":2452,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns"],"w":["2x Gauss Rifle","2x PPC","1x Medium Laser","1x Small Laser"],"hs":"14 IS Double"},{"n":"DVS-X10 MUSE EARTH","r":"Skirmisher","d":[3,3,2,0],"a":10,"s":3,"o":1,"b":"ARM,ENE,RCA","m":[4,6,0],"pv":50,"bv":3250,"e":"Jihad","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["2x Heavy PPC","2x Medium VSP Laser"],"hs":"16 IS Double"}]},{"c":"Dragon","t":60,"tech":"IS","v":[{"n":"DRG-1C","r":"Skirmisher","d":[1,2,1,0],"a":7,"s":5,"o":0,"b":"IF1,REAR1/1/-","m":[5,8,0],"pv":35,"bv":1215,"e":"Star League","f":["Kurita","LyranAlliance","Marian","Mercenaries","Outworlds","Steiner"],"w":["2x Medium Laser","1x AC/2","1x LRM 10"],"hs":"10 Single"},{"n":"DRG-1N","r":"Skirmisher","d":[2,2,2,0],"a":5,"s":5,"o":0,"b":"IF1,REAR1/1/-","m":[5,8,0],"pv":32,"bv":1125,"e":"Star League","f":["Kurita","Liao","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["2x Medium Laser","1x AC/5","1x LRM 10"],"hs":"10 Single"},{"n":"DRG-2Y (Yoriyoshi)","r":"Skirmisher","d":[3,2,0,0],"a":7,"s":5,"o":0,"b":"","m":[5,8,0],"pv":35,"bv":1257,"e":"Late Succession War - Renaissance","f":["ComStar","Kurita","Mercenaries"],"w":["1x Medium Laser","1x Large Laser","1x SRM 4","1x Flamer","1x Small Laser"],"hs":"16 Single"},{"n":"DRG-5N","r":"Skirmisher","d":[2,2,2,0],"a":5,"s":5,"o":0,"b":"CASE,IF1","m":[5,8,0],"pv":32,"bv":1223,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["1x Medium Laser","1x Ultra AC/5","1x LRM 10"],"hs":"10 Single"},{"n":"DRG-7N","r":"Skirmisher","d":[3,4,2,0],"a":5,"s":3,"o":0,"b":"CASE","m":[5,8,0],"pv":35,"bv":1495,"e":"Civil War","f":["FedCom","Kurita","Mercenaries","StIvesCompact"],"w":["1x AC/5","1x Gauss Rifle","1x Medium Laser","1x MRM 10"],"hs":"10 Single"}]},{"c":"Dragon Fire","t":75,"tech":"IS","v":[{"n":"DGR-3F","r":"Brawler","d":[4,5,3,0],"a":8,"s":3,"o":0,"b":"CASE,ECM,FLK1/1/1","m":[4,6,0],"pv":43,"bv":1855,"e":"Clan Invasion","f":["ClanNovacat","FedCom","Kurita","Liao","LyranAlliance","StIvesCompact","Steiner"],"w":["1x Gauss Rifle","1x LB 10-X AC","2x Medium Pulse Laser","1x Large Laser"],"hs":"10 IS Double"},{"n":"DGR-4F","r":"Brawler","d":[4,5,3,0],"a":8,"s":3,"o":0,"b":"CASE,ECM,FLK1/1/1","m":[4,6,0],"pv":43,"bv":1900,"e":"Clan Invasion","f":["FedCom","Kurita","Liao","StIvesCompact"],"w":["1x Gauss Rifle","1x LB 10-X AC","2x Medium Pulse Laser","1x ER Large Laser"],"hs":"10 IS Double"},{"n":"DGR-6FC","r":"Brawler","d":[4,4,3,0],"a":8,"s":3,"o":0,"b":"C3I,CASE,FLK1/1/1,MHQ2","m":[4,6,0],"pv":43,"bv":1858,"e":"Civil War","f":["Mercenaries"],"w":["1x Gauss Rifle","1x LB 10-X AC","2x ER Medium Laser","1x ER Large Laser"],"hs":"11 IS Double"},{"n":"DGR-6FC2 (Gregory)","r":"Brawler","d":[4,4,2,0],"a":8,"s":4,"o":0,"b":"C3I,CASE,MHQ2,TSM","m":[4,6,0],"pv":44,"bv":2230,"e":"Civil War","f":["ComStar","Mercenaries"],"w":["1x Light PPC","1x Plasma Rifle","1x Heavy Gauss Rifle","2x ER Medium Laser"],"hs":"11 IS Double"}]},{"c":"Dragon II","t":65,"tech":"IS","v":[{"n":"DRG-11K","r":"Missile Boat","d":[2,2,1,0],"a":7,"s":5,"o":0,"b":"ARTAIS-1,CASEII","m":[4,6,0],"pv":43,"bv":1598,"e":"Early Republic","f":["Kurita"],"w":["1x Medium X-Pulse Laser","1x ER PPC","1x Arrow IV"],"hs":"10 IS Double"},{"n":"DRG-11R","r":"Missile Boat","d":[2,2,2,0],"a":7,"s":3,"o":1,"b":"ARTAC-1,CASEII","m":[5,8,0],"pv":47,"bv":2300,"e":"Late Republic","f":["Kurita"],"w":["1x Medium Pulse Laser","1x ER PPC","1x Arrow IV","1x Anti-BattleArmor Pods (B-Pods)"],"hs":"10 IS Double"}]},{"c":"Dragonfly","t":40,"tech":"C","v":[{"n":"A","r":"Striker","d":[3,3,0,0],"a":4,"s":2,"o":2,"b":"CASE,OMNI","m":[8,12,8],"pv":38,"bv":1989,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","Liao","StIvesCompact"],"w":["1x SRM 6","5x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"B","r":"Striker","d":[2,2,2,0],"a":4,"s":2,"o":1,"b":"ENE,OMNI","m":[8,12,8],"pv":34,"bv":1830,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","Liao","StIvesCompact"],"w":["1x ER PPC","2x Small Pulse Laser","1x Flamer"],"hs":"10 Clan Double"},{"n":"C","r":"Striker","d":[3,2,0,0],"a":4,"s":2,"o":0,"b":"CASE,HT1/-/-,OMNI,PRB,RCN","m":[8,12,8],"pv":36,"bv":1344,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","Liao","StIvesCompact"],"w":["2x ER Medium Laser","3x Flamer","4x Machine Gun"],"hs":"10 Clan Double"},{"n":"D","r":"Striker","d":[4,4,0,0],"a":4,"s":2,"o":0,"b":"CASE,IF0*,OMNI","m":[8,12,8],"pv":42,"bv":1779,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","Liao","StIvesCompact"],"w":["1x Streak SRM 6","2x ER Medium Laser","1x ER Small Laser","1x LRM 5"],"hs":"10 Clan Double"},{"n":"Prime","r":"Scout","d":[3,3,0,0],"a":4,"s":2,"o":0,"b":"AMS,CASE,OMNI","m":[8,12,8],"pv":37,"bv":1450,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","Liao","StIvesCompact"],"w":["1x SRM 4","2x Medium Pulse Laser","1x Anti-Missile System","2x Machine Gun"],"hs":"10 Clan Double"}]},{"c":"Emperor","t":90,"tech":"IS","v":[{"n":"EMP-1A","r":"Juggernaut","d":[3,3,1,0],"a":9,"s":7,"o":0,"b":"AC1/1/1","m":[3,5,0],"pv":40,"bv":1453,"e":"Age of War","f":["Canopus","Davion","FedSuns","FreeRasalhague","Marik","Mercenaries","StIvesCompact"],"w":["2x AC/5","3x Medium Laser"],"hs":"10 Single"},{"n":"EMP-5A","r":"Juggernaut","d":[3,3,1,0],"a":9,"s":7,"o":2,"b":"","m":[3,5,3],"pv":42,"bv":1830,"e":"Age of War","f":["Davion","FedSuns","FreeRasalhague","Marik","Mercenaries","Outworlds","StIvesCompact"],"w":["2x Large Laser","2x AC/5","3x Medium Laser"],"hs":"16 Single"},{"n":"EMP-6A","r":"Juggernaut","d":[4,4,2,0],"a":9,"s":4,"o":1,"b":"CASE,FLK1/1/1","m":[3,5,3],"pv":42,"bv":1969,"e":"Star League","f":["Canopus","Davion","FedSuns","FreeRasalhague","Liao","Marik","StIvesCompact"],"w":["2x LB 10-X AC","2x Large Laser","2x Medium Pulse Laser","1x Medium Laser"],"hs":"12 IS Double"},{"n":"EMP-6A-EC","r":"Sniper","d":[4,4,3,0],"a":9,"s":4,"o":2,"b":"CASE,FLK1/1/1","m":[3,5,3],"pv":44,"bv":2165,"e":"Early Succession War","f":["Mercenaries"],"w":["1x LB 10-X AC","2x ER Large Laser","1x LB 5-X AC","1x Prototype Streak SRM 4","2x Medium Pulse Laser"],"hs":"14 IS Double"},{"n":"EMP-6A (Nerran)","r":"Sniper","d":[4,4,4,0],"a":9,"s":4,"o":0,"b":"CASE,FLK1/1/1","m":[3,5,3],"pv":43,"bv":2247,"e":"Civil War","f":["ClanGoliathScorpion","ComStar"],"w":["1x Large Laser","1x LB 10-X AC","1x Gauss Rifle","1x ER PPC"],"hs":"14 IS Double"}]},{"c":"Enforcer","t":50,"tech":"IS","v":[{"n":"ENF-4R","r":"Skirmisher","d":[3,2,0,0],"a":5,"s":4,"o":0,"b":"AC1/1/-","m":[4,6,4],"pv":25,"bv":1032,"e":"Star League","f":["Davion","FedCom","FedSuns","Kurita","Liao","StIvesCompact"],"w":["1x Large Laser","1x AC/10","1x Small Laser"],"hs":"12 Single"},{"n":"ENF-4R (Daniel)","r":"Brawler","d":[3,3,2,0],"a":5,"s":4,"o":0,"b":"","m":[4,6,4],"pv":29,"bv":1357,"e":"Late Succession War - Renaissance","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["2x Medium Laser","1x Prototype Gauss Rifle","1x Small Laser"],"hs":"11 Single"},{"n":"ENF-5D","r":"Skirmisher","d":[2,2,2,0],"a":5,"s":2,"o":0,"b":"CASE,FLK1/1/1","m":[5,8,5],"pv":27,"bv":1308,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","StIvesCompact"],"w":["1x ER Large Laser","1x LB 10-X AC","1x Small Laser"],"hs":"12 Single"},{"n":"ENF-5D (Daniel)","r":"Skirmisher","d":[3,3,2,0],"a":5,"s":2,"o":0,"b":"CASE","m":[5,8,5],"pv":31,"bv":1738,"e":"Clan Invasion","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["2x ER Medium Laser","1x Gauss Rifle","1x ER Small Laser"],"hs":"10 IS Double"},{"n":"ENF-5R","r":"Brawler","d":[2,2,1,0],"a":5,"s":3,"o":0,"b":"CASEII,FLK1/1/1,REL","m":[4,6,4],"pv":24,"bv":1192,"e":"Dark Age","f":["Davion","FedSuns","StIvesCompact"],"w":["1x Large Re-engineered Laser","1x LB 10-X AC","1x ER Small Laser"],"hs":"10 IS Double"}]},{"c":"Enforcer III","t":50,"tech":"IS","v":[{"n":"ENF-6M","r":"Sniper","d":[3,3,3,0],"a":5,"s":2,"o":0,"b":"","m":[5,8,5],"pv":32,"bv":1460,"e":"Clan Invasion","f":["Davion","FedSuns","StIvesCompact"],"w":["1x ER Large Laser","1x Ultra AC/10","1x ER Small Laser"],"hs":"12 IS Double"},{"n":"ENF-6G","r":"Skirmisher","d":[4,4,2,0],"a":5,"s":2,"o":0,"b":"","m":[5,8,5],"pv":35,"bv":1858,"e":"Civil War","f":["Davion","FedSuns","Mercenaries","StIvesCompact"],"w":["1x Gauss Rifle","1x Medium Pulse Laser","3x ER Medium Laser","1x ER Small Laser"],"hs":"10 IS Double"},{"n":"ENF-6T","r":"Sniper","d":[2,3,2,0],"a":6,"s":2,"o":0,"b":"","m":[5,8,5],"pv":33,"bv":1720,"e":"Civil War","f":["Davion","FedSuns","Mercenaries"],"w":["1x Gauss Rifle","1x ER Medium Laser"],"hs":"10 IS Double"},{"n":"ENF-6H","r":"Skirmisher","d":[3,3,0,0],"a":5,"s":2,"o":2,"b":"CASE","m":[5,8,5],"pv":31,"bv":1603,"e":"Civil War","f":["Davion","FedSuns"],"w":["1x Ultra AC/20","3x ER Medium Laser"],"hs":"10 IS Double"},{"n":"ENF-6Ma","r":"Skirmisher","d":[3,3,1,0],"a":5,"s":2,"o":0,"b":"AC1/1/-","m":[5,8,5],"pv":30,"bv":1275,"e":"Civil War","f":["Davion","FedSuns","StIvesCompact"],"w":["1x ER Large Laser","1x AC/10","1x ER Small Laser"],"hs":"12 IS Double"}]},{"c":"Fenris","t":45,"tech":"C","v":[{"n":"A","r":"Striker","d":[2,2,0,0],"a":5,"s":2,"o":0,"b":"AMS,CASE,FLK0*/0*/0*,OMNI","m":[8,12,0],"pv":36,"bv":1323,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x LB 2-X AC","2x ER Medium Laser","1x Anti-Missile System"],"hs":"12 Clan Double"},{"n":"B","r":"Striker","d":[3,3,1,0],"a":5,"s":2,"o":0,"b":"CASE,OMNI,SRM1/1","m":[8,12,0],"pv":40,"bv":1461,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x ER Large Laser","1x SRM 4","1x SRM 6","1x Small Pulse Laser"],"hs":"12 Clan Double"},{"n":"C","r":"Missile Boat","d":[2,2,2,0],"a":5,"s":2,"o":0,"b":"CASE,IF1,OMNI","m":[8,12,0],"pv":37,"bv":1211,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["3x LRM 5","1x ER Small Laser"],"hs":"12 Clan Double"},{"n":"D","r":"Striker","d":[4,4,0,0],"a":5,"s":2,"o":0,"b":"AMS,CASE,OMNI","m":[8,12,0],"pv":45,"bv":1653,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["4x Medium Pulse Laser","1x Anti-Missile System"],"hs":"12 Clan Double"},{"n":"Prime","r":"Striker","d":[3,3,2,0],"a":5,"s":2,"o":0,"b":"CASE,OMNI,PRB,RCN","m":[8,12,0],"pv":44,"bv":1678,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x ER PPC","1x ER Small Laser","1x Streak SRM 2"],"hs":"12 Clan Double"}]},{"c":"Firestarter","t":35,"tech":"IS","v":[{"n":"FS9-A","r":"Scout","d":[2,1,0,0],"a":3,"s":3,"o":0,"b":"ENE,HT1/-/-,REAR0*/-/-","m":[6,9,6],"pv":20,"bv":773,"e":"Age of War","f":["Mercenaries"],"w":["2x Medium Laser","4x Flamer","2x Small Laser"],"hs":"10 Single"},{"n":"FS9-K","r":"Scout","d":[2,1,0,0],"a":3,"s":3,"o":0,"b":"ENE,REAR0*/-/-","m":[6,9,6],"pv":19,"bv":763,"e":"Age of War","f":["Mercenaries"],"w":["2x Small Laser","1x Large Laser","2x Flamer"],"hs":"10 Single"},{"n":"FS9-H","r":"Scout","d":[2,1,0,0],"a":3,"s":3,"o":0,"b":"HT1/-/-,REAR0*/-/-","m":[6,9,6],"pv":20,"bv":694,"e":"Star League","f":["ClanFireMandrill","ClanHellsHorses","Davion","FedSuns","Liao","Marik","StIvesCompact"],"w":["2x Medium Laser","4x Flamer","2x Machine Gun"],"hs":"10 Single"},{"n":"FS9-M 'Mirage'","r":"Scout","d":[2,1,0,0],"a":4,"s":3,"o":0,"b":"","m":[6,9,6],"pv":21,"bv":798,"e":"Early Succession War","f":["FedCom","Mercenaries"],"w":["2x Medium Laser","2x Small Laser","2x Machine Gun"],"hs":"11 Single"},{"n":"FS9-S","r":"Scout","d":[1,1,0,0],"a":3,"s":3,"o":0,"b":"AMS,HT1/-/-,PRB,RCN,REAR0*/-/-","m":[6,9,6],"pv":23,"bv":754,"e":"Late Succession War - Renaissance","f":["Liao","Mercenaries","StIvesCompact"],"w":["4x Flamer","2x Medium Laser","1x Anti-Missile System","1x Small Laser"],"hs":"10 Single"}]},{"c":"Flashman","t":75,"tech":"IS","v":[{"n":"FLS-8K","r":"Skirmisher","d":[4,4,0,0],"a":7,"s":3,"o":1,"b":"AMS,REAR1/1/-","m":[5,8,0],"pv":41,"bv":1779,"e":"Star League","f":["FedCom","Marik","StIvesCompact"],"w":["3x Large Laser","5x Medium Laser","1x Anti-Missile System","1x Flamer"],"hs":"15 IS Double"},{"n":"FLS-7K","r":"Brawler","d":[4,3,0,0],"a":7,"s":6,"o":1,"b":"ENE,REAR1/1/-","m":[4,6,0],"pv":36,"bv":1480,"e":"Early Succession War","f":["FedCom","Kurita","Liao","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["2x Large Laser","5x Medium Laser","1x Flamer"],"hs":"23 Single"},{"n":"FLS-9C","r":"Skirmisher","d":[4,4,3,0],"a":7,"s":3,"o":2,"b":"C3I,ENE,MHQ2,REAR1/1/-","m":[5,8,0],"pv":48,"bv":1779,"e":"Clan Invasion","f":["Mercenaries"],"w":["3x ER Large Laser","4x Medium Pulse Laser","1x Medium Laser"],"hs":"16 IS Double"},{"n":"FLS-C","r":"Skirmisher","d":[4,4,0,0],"a":7,"s":3,"o":1,"b":"AMS,C3S,MHQ1,REAR1/1/-","m":[5,8,0],"pv":44,"bv":1774,"e":"Civil War","f":["Kurita","Mercenaries"],"w":["3x Large Laser","5x Medium Laser","1x Anti-Missile System"],"hs":"15 IS Double"},{"n":"FLS-9B","r":"Skirmisher","d":[3,3,2,0],"a":7,"s":4,"o":2,"b":"C3I,ENE,MHQ2","m":[5,8,0],"pv":44,"bv":1600,"e":"Jihad","f":["Mercenaries"],"w":["2x ER Large Laser","2x Medium Pulse Laser","2x ER Medium Laser","1x ER Small Laser"],"hs":"12 IS Double"}]},{"c":"Flea","t":20,"tech":"IS","v":[{"n":"FLE-4","r":"Scout","d":[2,1,0,0],"a":1,"s":2,"o":0,"b":"ENE,REAR0*/-/-","m":[6,9,0],"pv":12,"bv":432,"e":"Age of War","f":["FreeRasalhague","Marik","Mercenaries","Outworlds"],"w":["2x Small Laser","1x Large Laser","1x Flamer"],"hs":"10 Single"},{"n":"FLE-14","r":"Scout","d":[1,1,0,0],"a":1,"s":1,"o":0,"b":"ENE,JMPW2","m":[9,14,4],"pv":14,"bv":270,"e":"Age of War","f":["Marik","Mercenaries"],"w":["1x Medium Laser"],"hs":"10 Single"},{"n":"FLE-15","r":"Scout","d":[2,1,0,0],"a":2,"s":2,"o":0,"b":"REAR1/-/-","m":[6,9,0],"pv":14,"bv":430,"e":"Age of War","f":["FreeRasalhague","Marik","Mercenaries","Outworlds"],"w":["2x Medium Laser","2x Machine Gun","2x Small Laser","1x Flamer"],"hs":"10 Single"},{"n":"FLE-16","r":"Scout","d":[2,1,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[9,14,0],"pv":19,"bv":506,"e":"Late Succession War - Renaissance","f":["Mercenaries"],"w":["2x Medium Laser","1x Flamer"],"hs":"10 Single"},{"n":"FLE-17","r":"Striker","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"ENE,REAR1/-/-","m":[6,9,0],"pv":23,"bv":510,"e":"Late Succession War - Renaissance","f":["Liao","Marik","StIvesCompact"],"w":["2x Medium Pulse Laser","2x Small Laser","1x Flamer"],"hs":"10 Single"}]},{"c":"Gladiator","t":95,"tech":"IS","v":[{"n":"GLD-1R","r":"Brawler","d":[2,2,0,0],"a":6,"s":5,"o":0,"b":"ENE","m":[4,6,0],"pv":27,"bv":1027,"e":"Age of War","f":["Canopus","FedCom","Kurita","Marian","Marik","Mercenaries","Outworlds","StIvesCompact"],"w":["2x Medium Laser","1x Large Laser"],"hs":"14 Single"},{"n":"GLD-2R","r":"Skirmisher","d":[2,2,0,0],"a":6,"s":5,"o":0,"b":"ENE","m":[5,8,0],"pv":31,"bv":1184,"e":"Age of War","f":["Mercenaries"],"w":["2x Medium Laser","1x Large Laser"],"hs":"19 Single"},{"n":"GLD-3R","r":"Missile Boat","d":[2,2,2,0],"a":5,"s":5,"o":1,"b":"IF1,LRM1/1/1","m":[5,8,5],"pv":33,"bv":1282,"e":"Age of War","f":["Mercenaries","StIvesCompact"],"w":["2x Medium Laser","2x LRM 10"],"hs":"12 Single"},{"n":"GLD-4R","r":"Skirmisher","d":[2,2,1,0],"a":5,"s":5,"o":1,"b":"","m":[5,8,5],"pv":31,"bv":1291,"e":"Age of War","f":["Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x PPC","1x SRM 6"],"hs":"13 Single"},{"n":"A","r":"Skirmisher","d":[5,5,4,0],"a":9,"s":5,"o":2,"b":"CASE,JMPW1,OMNI","m":[4,6,4],"pv":57,"bv":3112,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanNovacat","ClanWolf","Liao","StIvesCompact"],"w":["3x Large Pulse Laser","4x ER Medium Laser","2x Machine Gun"],"hs":"19 Clan Double"}]},{"c":"Goshawk","t":55,"tech":"C","v":[{"n":"6","r":"Skirmisher","d":[4,3,1,0],"a":6,"s":3,"o":0,"b":"CASE","m":[6,9,6],"pv":35,"bv":1959,"e":"Early Succession War","f":["ClanJadeFalcon","ClanStarAdder"],"w":["4x Machine Gun","3x ER Medium Laser","2x Ultra AC/2"],"hs":"11 Clan Double"},{"n":"2","r":"Skirmisher","d":[5,4,2,0],"a":6,"s":3,"o":0,"b":"CASE","m":[6,9,6],"pv":40,"bv":1989,"e":"Late Succession War - LosTech","f":["ClanJadeFalcon"],"w":["4x Machine Gun","2x Medium Pulse Laser","1x Ultra AC/10"],"hs":"10 Clan Double"},{"n":"5","r":"Skirmisher","d":[5,5,2,0],"a":6,"s":3,"o":0,"b":"CASE,IF1","m":[6,9,6],"pv":44,"bv":2572,"e":"Late Succession War - LosTech","f":["ClanJadeFalcon","ClanStarAdder"],"w":["4x Machine Gun","4x Medium Pulse Laser","1x LRM 20"],"hs":"10 Clan Double"},{"n":"3","r":"Skirmisher","d":[4,4,2,0],"a":6,"s":3,"o":2,"b":"CASE","m":[6,9,6],"pv":41,"bv":2466,"e":"Civil War","f":["ClanJadeFalcon","ClanStarAdder"],"w":["1x ATM 3","1x ER PPC","3x Heavy Medium Laser","2x SRM 2"],"hs":"15 Clan Double"},{"n":"4","r":"Skirmisher","d":[8,7,1,0],"a":6,"s":3,"o":0,"b":"CASE","m":[6,9,0],"pv":51,"bv":2069,"e":"Civil War","f":["ClanJadeFalcon","ClanStarAdder"],"w":["3x ER Small Laser","4x ER Medium Laser","2x ATM 6"],"hs":"17 Clan Double"}]},{"c":"Goshawk II","t":45,"tech":"C","v":[{"n":"2","r":"Striker","d":[3,2,2,0],"a":5,"s":2,"o":0,"b":"CASE,ECM","m":[7,11,7],"pv":39,"bv":1767,"e":"Early Republic","f":["Davion","FedSuns","Kurita","Mercenaries"],"w":["2x ER Flamer","1x Streak SRM 2","1x ER Large Laser","2x Micro Pulse Laser"],"hs":"11 Clan Double"},{"n":"3","r":"Striker","d":[3,3,2,0],"a":5,"s":2,"o":0,"b":"ARM,ENE","m":[7,11,7],"pv":42,"bv":2115,"e":"Early Republic","f":["Davion","FedSuns","Kurita","Mercenaries"],"w":["1x ER Large Laser","2x Medium Pulse Laser"],"hs":"10 Clan Double"},{"n":"4","r":"Striker","d":[2,2,1,0],"a":5,"s":2,"o":1,"b":"CASE,HT1/1/1","m":[7,11,7],"pv":38,"bv":1936,"e":"Late Republic","f":["Davion","FedSuns","Kurita"],"w":["1x Plasma Cannon","1x Streak LRM 10","1x Improved Heavy Large Laser"],"hs":"12 Clan Double"},{"n":"RISC","r":"Striker","d":[2,2,1,0],"a":5,"s":2,"o":1,"b":"CASE,ECS,HT1/1/1","m":[7,11,7],"pv":38,"bv":1886,"e":"Dark Age","f":["Mercenaries"],"w":["1x Plasma Cannon","1x Streak LRM 10","1x Improved Heavy Large Laser"],"hs":"11 Clan Double"}]},{"c":"Grasshopper","t":70,"tech":"IS","v":[{"n":"GHR-5H","r":"Skirmisher","d":[3,4,0,0],"a":7,"s":6,"o":0,"b":"IF0*","m":[4,6,4],"pv":37,"bv":1427,"e":"Star League","f":["FreeRasalhague","Liao","Mercenaries","Outworlds","StIvesCompact"],"w":["4x Medium Laser","1x Large Laser","1x LRM 5"],"hs":"22 Single"},{"n":"GHR-5N","r":"Skirmisher","d":[3,4,1,0],"a":7,"s":6,"o":0,"b":"ENE","m":[4,6,4],"pv":37,"bv":1511,"e":"Late Succession War - Renaissance","f":["Liao","Mercenaries","StIvesCompact"],"w":["5x Medium Laser","1x PPC"],"hs":"22 Single"},{"n":"GHR-5J","r":"Skirmisher","d":[3,3,1,0],"a":7,"s":6,"o":0,"b":"AMS","m":[4,6,4],"pv":36,"bv":1354,"e":"Late Succession War - Renaissance","f":["Liao","StIvesCompact"],"w":["2x Medium Laser","1x Anti-Missile System","1x ER Large Laser","1x Streak SRM 2"],"hs":"22 Single"},{"n":"GHR-C","r":"Skirmisher","d":[3,3,1,0],"a":7,"s":6,"o":0,"b":"AMS,C3S,MHQ1","m":[4,6,4],"pv":39,"bv":1366,"e":"Clan Invasion","f":["Liao","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x Anti-Missile System","1x ER Large Laser","1x Streak SRM 2"],"hs":"22 Single"},{"n":"(Reynolds)","r":"Skirmisher","d":[4,4,3,0],"a":7,"s":6,"o":2,"b":"ENE","m":[4,6,4],"pv":42,"bv":2344,"e":"Clan Invasion","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["4x ER Medium Laser","3x ER Large Laser"],"hs":"18 IS Double"}]},{"c":"Griffin","t":55,"tech":"IS","v":[{"n":"GRF-1A","r":"Sniper","d":[1,1,1,0],"a":5,"s":5,"o":1,"b":"IF0*,OVL","m":[4,6,3],"pv":25,"bv":1024,"e":"Age of War","f":["FedCom","Mercenaries","StIvesCompact"],"w":["1x Primitive Prototype PPC","1x LRM 5"],"hs":"11 Single"},{"n":"GRF-1N","r":"Sniper","d":[1,2,2,0],"a":5,"s":5,"o":0,"b":"IF1","m":[5,8,5],"pv":31,"bv":1272,"e":"Age of War","f":["ClanIceHellion","ClanJadeFalcon","Liao","StIvesCompact"],"w":["1x PPC","1x LRM 10"],"hs":"12 Single"},{"n":"GRF-1RG","r":"Skirmisher","d":[4,3,0,0],"a":5,"s":5,"o":0,"b":"","m":[5,8,0],"pv":33,"bv":1167,"e":"Star League","f":["FedCom","Mercenaries"],"w":["1x Large Laser","3x Medium Laser","2x Small Laser","2x Machine Gun"],"hs":"17 Single"},{"n":"GRF-2N","r":"Skirmisher","d":[3,3,1,0],"a":6,"s":5,"o":0,"b":"CASE,ECM,SRM2/2","m":[5,8,5],"pv":38,"bv":1606,"e":"Star League","f":["Canopus","ClanWolf","Davion","FedSuns","FreeRasalhague","Kurita","Marik","StIvesCompact"],"w":["1x ER PPC","2x SRM 6"],"hs":"11 IS Double"},{"n":"GRF-1S","r":"Skirmisher","d":[2,2,0,0],"a":5,"s":5,"o":1,"b":"IF0*","m":[5,8,5],"pv":31,"bv":1253,"e":"Early Succession War","f":["FedCom","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["1x Large Laser","2x Medium Laser","1x LRM 5"],"hs":"16 Single"}]},{"c":"Griffin IIC","t":40,"tech":"C","v":[{"n":"2","r":"Striker","d":[3,3,1,0],"a":4,"s":3,"o":1,"b":"CASE","m":[6,9,6],"pv":30,"bv":1516,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanWolf","Kurita","StIvesCompact","StarLeague"],"w":["4x Streak SRM 2","1x ER Large Laser","1x ER Small Laser"],"hs":"10 Clan Double"},{"n":"3","r":"Striker","d":[3,3,1,0],"a":4,"s":3,"o":1,"b":"CASE","m":[6,9,6],"pv":30,"bv":1532,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanNovacat","ClanStarAdder","ClanSteelViper"],"w":["2x Heavy Medium Laser","2x Streak SRM 2","1x ER Large Laser","1x Heavy Small Laser"],"hs":"10 Clan Double"},{"n":"4","r":"Striker","d":[3,3,2,0],"a":4,"s":3,"o":0,"b":"CASE","m":[6,9,6],"pv":30,"bv":1475,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGoliathScorpion","ClanIceHellion","ClanNovacat","ClanStarAdder","ClanSteelViper","Davion","FedSuns","Kurita"],"w":["2x ATM 3","1x ER Large Laser","1x ER Small Laser"],"hs":"10 Clan Double"},{"n":"5","r":"Striker","d":[3,3,1,0],"a":4,"s":3,"o":0,"b":"CASE,JMPS1","m":[6,9,7],"pv":36,"bv":1344,"e":"Jihad","f":["ClanDiamondShark","ClanNovacat"],"w":["6x Light Machine Gun","1x ER Small Laser","1x ER Large Laser"],"hs":"10 Clan Double"},{"n":"6","r":"Striker","d":[3,3,0,0],"a":4,"s":3,"o":0,"b":"CASE,JMPS1","m":[5,8,8],"pv":36,"bv":1468,"e":"Jihad","f":["ClanNovacat","Kurita"],"w":["1x Heavy Large Laser","2x ATM 3"],"hs":"10 Clan Double"}]},{"c":"Guillotine","t":70,"tech":"IS","v":[{"n":"GLT-3N","r":"Skirmisher","d":[4,4,0,0],"a":6,"s":6,"o":0,"b":"CASE","m":[4,6,4],"pv":35,"bv":1418,"e":"Age of War","f":["ClanBloodSpirit","ClanGoliathScorpion","ClanHellsHorses","ClanSteelViper","Kurita","LyranAlliance","Marian","StIvesCompact","Steiner"],"w":["1x Large Laser","4x Medium Laser","1x SRM 6"],"hs":"25 Single"},{"n":"GLT-4L","r":"Skirmisher","d":[4,4,0,0],"a":6,"s":6,"o":0,"b":"","m":[4,6,4],"pv":35,"bv":1400,"e":"Early Succession War","f":["Canopus","Liao","Marik","StIvesCompact"],"w":["1x Large Laser","4x Medium Laser","1x SRM 6"],"hs":"22 Single"},{"n":"GLT-4P","r":"Skirmisher","d":[4,4,1,0],"a":5,"s":6,"o":0,"b":"","m":[4,6,4],"pv":34,"bv":1376,"e":"Early Succession War","f":["Marik","Mercenaries","StIvesCompact"],"w":["1x PPC","4x Medium Laser","1x SRM 6"],"hs":"22 Single"},{"n":"GLT-5M","r":"Skirmisher","d":[4,4,1,0],"a":6,"s":6,"o":0,"b":"CASE","m":[4,6,4],"pv":36,"bv":1472,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Marik","StIvesCompact"],"w":["1x ER Large Laser","4x Medium Laser","1x SRM 6"],"hs":"25 Single"},{"n":"GLT-8D","r":"Skirmisher","d":[4,4,2,0],"a":7,"s":6,"o":2,"b":"CASE","m":[4,6,4],"pv":41,"bv":1891,"e":"Civil War","f":["Davion","FedSuns"],"w":["2x ER Large Laser","4x ER Medium Laser","1x Streak SRM 6"],"hs":"14 IS Double"}]},{"c":"Guillotine IIC","t":70,"tech":"C","v":[{"n":"2","r":"Skirmisher","d":[5,5,2,0],"a":7,"s":6,"o":1,"b":"CASE,JMPS1","m":[4,6,6],"pv":47,"bv":2721,"e":"Jihad","f":["ClanCoyote","ClanWolf","Liao","Marik","StarLeague"],"w":["1x ER PPC","4x ER Medium Laser","1x Streak SRM 4"],"hs":"16 Clan Double"}]},{"c":"Gunslinger","t":85,"tech":"IS","v":[{"n":"GUN-1ERD","r":"Juggernaut","d":[5,5,3,0],"a":8,"s":4,"o":0,"b":"ECM,JMPW1,PRB,RCN,REAR1/1/-","m":[3,5,2],"pv":48,"bv":2286,"e":"Clan Invasion","f":["Canopus","Davion","FedCom","FedSuns","Kurita","Liao","LyranAlliance","StIvesCompact","Steiner"],"w":["2x Medium Pulse Laser","2x Gauss Rifle","4x Medium Laser","1x Small Laser"],"hs":"10 IS Double"},{"n":"GUN-2ERD","r":"Juggernaut","d":[5,5,3,0],"a":8,"s":4,"o":0,"b":"C3M,ECM,MHQ5,TAG","m":[3,5,3],"pv":53,"bv":2423,"e":"Civil War","f":["Davion","FedCom","FedSuns","Kurita","StIvesCompact"],"w":["2x Gauss Rifle","4x ER Medium Laser","1x C3 Computer (Master)"],"hs":"10 IS Double"},{"n":"GUN-1ERD (Jared)","r":"Missile Boat","d":[6,6,2,0],"a":9,"s":4,"o":1,"b":"ECM,IF2,LRM1/1/2,PRB,RCN,REAR1/1/-","m":[3,5,0],"pv":55,"bv":1813,"e":"Civil War","f":["ComStar","FedCom","Mercenaries"],"w":["2x Medium Pulse Laser","2x LRM 15","4x Streak SRM 4","4x Medium Laser","1x Small Laser"],"hs":"13 IS Double"},{"n":"GUN-2ERDr","r":"Juggernaut","d":[5,5,3,0],"a":8,"s":4,"o":1,"b":"C3BSM,MHQ6,TAG","m":[3,5,3],"pv":52,"bv":2371,"e":"Jihad","f":["Davion","FedSuns","Kurita"],"w":["2x Gauss Rifle","4x ER Medium Laser","1x C3 Boosted System (Master)","1x ER Small Laser"],"hs":"10 IS Double"},{"n":"GUN-3ERD","r":"Juggernaut","d":[5,6,3,0],"a":8,"s":5,"o":1,"b":"BRA,CASEII,JMPW1,REAR1/1/-","m":[3,5,2],"pv":49,"bv":2844,"e":"Dark Age","f":["Kurita","Liao","StIvesCompact"],"w":["3x Small X-Pulse Laser","2x Gauss Rifle","4x ER Medium Laser"],"hs":"10 IS Double"}]},{"c":"Hankyu","t":30,"tech":"C","v":[{"n":"A","r":"Striker","d":[3,3,0,0],"a":3,"s":2,"o":0,"b":"CASE,OMNI,JMPW1","m":[8,12,6],"pv":32,"bv":1117,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","Kurita","Liao","StIvesCompact"],"w":["2x Streak SRM 6","1x Flamer","1x Small Pulse Laser"],"hs":"10 Clan Double"},{"n":"B","r":"Striker","d":[2,2,0,0],"a":3,"s":2,"o":0,"b":"CASE,FLK0*/0*/0*,OMNI,JMPW1","m":[8,12,6],"pv":28,"bv":1076,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","Kurita","Liao","StIvesCompact"],"w":["1x ER Medium Laser","1x Medium Pulse Laser","1x LB 2-X AC","1x Flamer"],"hs":"10 Clan Double"},{"n":"C","r":"Striker","d":[3,3,0,0],"a":3,"s":2,"o":2,"b":"ENE,OMNI,PRB,RCN,JMPW1","m":[8,12,6],"pv":37,"bv":1840,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","Kurita","Liao","StIvesCompact"],"w":["4x ER Medium Laser","2x Medium Pulse Laser","1x Flamer"],"hs":"10 Clan Double"},{"n":"D","r":"Missile Boat","d":[2,2,2,0],"a":3,"s":2,"o":0,"b":"CASE,IF1,LRM1/1/1,OMNI,JMPW1","m":[8,12,6],"pv":30,"bv":1080,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","Kurita","Liao","StIvesCompact"],"w":["2x LRM 10","1x Flamer"],"hs":"10 Clan Double"},{"n":"Prime","r":"Striker","d":[3,2,1,0],"a":3,"s":2,"o":0,"b":"CASE,ECM,IF1,OMNI,PRB,RCN,TAG,JMPW1","m":[8,12,6],"pv":36,"bv":1334,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","Kurita","Liao","StIvesCompact"],"w":["2x ER Medium Laser","2x LRM 5","1x TAG","1x Flamer"],"hs":"10 Clan Double"}]},{"c":"Hatchetman","t":45,"tech":"IS","v":[{"n":"HCT-3F","r":"Brawler","d":[2,2,0,0],"a":3,"s":4,"o":0,"b":"AC1/1/-,MEL","m":[4,6,4],"pv":20,"bv":854,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Kurita","Liao","Marian","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x AC/10"],"hs":"11 Single"},{"n":"HCT-3F (Austin)","r":"Brawler","d":[3,3,1,0],"a":3,"s":4,"o":0,"b":"FLK1/1/1,MEL","m":[4,6,4],"pv":24,"bv":962,"e":"Late Succession War - Renaissance","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["3x Medium Laser","1x Prototype LB 10-X Autocannon"],"hs":"11 Single"},{"n":"HCT-5S","r":"Brawler","d":[2,2,1,0],"a":5,"s":2,"o":1,"b":"CASE,FLK1/1/1,MEL","m":[4,6,4],"pv":24,"bv":1039,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Liao","LyranAlliance","StIvesCompact","StarLeague","Steiner"],"w":["3x Medium Pulse Laser","1x LB 10-X AC"],"hs":"10 Single"},{"n":"HCT-5S (Austin)","r":"Brawler","d":[3,3,1,0],"a":5,"s":2,"o":0,"b":"CASE,FLK1/1/1,MEL","m":[4,6,4],"pv":26,"bv":1174,"e":"Clan Invasion","f":["ComStar","Davion","FedSuns","Mercenaries"],"w":["3x ER Medium Laser","1x LB 10-X AC"],"hs":"10 IS Double"},{"n":"HCT-5D","r":"Brawler","d":[3,3,2,0],"a":4,"s":2,"o":0,"b":"MEL","m":[4,6,4],"pv":25,"bv":1012,"e":"Civil War","f":["Davion","FedSuns","StIvesCompact"],"w":["1x ER Medium Laser","1x Ultra AC/10"],"hs":"10 IS Double"}]},{"c":"Hermes","t":30,"tech":"IS","v":[{"n":"HER-1S","r":"Scout","d":[2,1,0,0],"a":3,"s":3,"o":0,"b":"ENE","m":[9,14,0],"pv":25,"bv":716,"e":"Star League","f":["ClanCoyote","ClanGhostBear","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","FreeRasalhague","Kurita","Marik","Mercenaries","Outworlds"],"w":["1x Flamer","2x Medium Laser"],"hs":"10 Single"},{"n":"HER-1Sb","r":"Striker","d":[3,2,0,0],"a":4,"s":1,"o":0,"b":"ENE,PRB,RCN","m":[9,14,0],"pv":37,"bv":1112,"e":"Star League","f":["ClanGhostBear","ClanHellsHorses","Marik","Mercenaries"],"w":["1x Flamer","4x Medium Laser","1x Small Laser"],"hs":"10 IS Double"},{"n":"HER-1A","r":"Scout","d":[2,1,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[9,14,0],"pv":21,"bv":601,"e":"Early Succession War","f":["Kurita","Marik","Mercenaries"],"w":["1x Flamer","2x Medium Laser"],"hs":"10 Single"},{"n":"HER-1B","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[9,14,0],"pv":25,"bv":687,"e":"Early Succession War","f":["Kurita","Marik","Mercenaries"],"w":["3x Medium Laser"],"hs":"10 Single"},{"n":"HER-3S","r":"Scout","d":[1,1,0,0],"a":1,"s":3,"o":0,"b":"ENE,PRB,RCN","m":[9,14,0],"pv":22,"bv":649,"e":"Late Succession War - Renaissance","f":["Marik","Mercenaries"],"w":["2x Medium Laser"],"hs":"10 Single"}]},{"c":"Hermes II","t":40,"tech":"IS","v":[{"n":"HER-2S","r":"Scout","d":[2,1,1,0],"a":4,"s":3,"o":0,"b":"","m":[6,9,0],"pv":22,"bv":784,"e":"Early Succession War","f":["Canopus","FreeRasalhague","Kurita","Marik","Mercenaries","StIvesCompact"],"w":["1x Flamer","1x Medium Laser","1x AC/5"],"hs":"10 Single"},{"n":"HER-2M 'Mercury'","r":"Striker","d":[3,2,0,0],"a":4,"s":3,"o":0,"b":"","m":[7,11,0],"pv":33,"bv":910,"e":"Early Succession War","f":["Marik","Mercenaries"],"w":["1x Flamer","3x Medium Laser","2x Machine Gun"],"hs":"11 Single"},{"n":"HER-4K 'Hermes III'","r":"Scout","d":[2,2,0,0],"a":4,"s":3,"o":0,"b":"ENE","m":[6,9,0],"pv":24,"bv":976,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x Large Laser"],"hs":"11 Single"},{"n":"HER-5S","r":"Striker","d":[2,2,1,0],"a":4,"s":3,"o":0,"b":"","m":[6,9,0],"pv":25,"bv":857,"e":"Clan Invasion","f":["Canopus","Davion","FedCom","FedSuns","FreeRasalhague","Kurita","Marian","Marik","StIvesCompact"],"w":["1x Flamer","1x Medium Pulse Laser","1x Ultra AC/5"],"hs":"10 IS Double"},{"n":"HER-5ME 'Mercury Elite'","r":"Sniper","d":[1,1,1,0],"a":3,"s":3,"o":0,"b":"","m":[6,9,0],"pv":19,"bv":847,"e":"Clan Invasion","f":["Marik","Mercenaries"],"w":["1x Light Gauss Rifle"],"hs":"10 IS Double"}]},{"c":"Hermes III","t":40,"tech":"IS","v":[{"n":"HER-4K","r":"Scout","d":[2,2,0,0],"a":4,"s":3,"o":0,"b":"ENE","m":[6,9,0],"pv":24,"bv":976,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x Large Laser"],"hs":"11 Single"}]},{"c":"Highlander","t":90,"tech":"IS","v":[{"n":"HGN-732","r":"Sniper","d":[3,4,3,0],"a":9,"s":7,"o":1,"b":"CASE,IF1","m":[3,5,3],"pv":47,"bv":2227,"e":"Star League","f":["Canopus","Davion","FedCom","FedSuns","Kurita","Liao","Marian","StIvesCompact"],"w":["1x SRM 6","1x Gauss Rifle","1x LRM 20","2x Medium Laser"],"hs":"12 Single"},{"n":"HGN-732b","r":"Sniper","d":[5,6,4,0],"a":9,"s":7,"o":0,"b":"CASE,IF1","m":[3,5,3],"pv":53,"bv":2335,"e":"Star League","f":["Canopus","ClanDiamondShark","Davion","FedCom","FedSuns","Marik","StIvesCompact"],"w":["1x SRM 6","1x Gauss Rifle","1x LRM 20","3x Medium Laser"],"hs":"10 IS Double"},{"n":"HGN-732 (Colleen)","r":"Juggernaut","d":[4,5,3,0],"a":9,"s":7,"o":1,"b":"CASE,IF2,LRM1/1/2","m":[3,5,3],"pv":51,"bv":2164,"e":"Early Succession War","f":["ClanBloodSpirit","ComStar","Mercenaries"],"w":["1x Prototype Streak SRM 6","1x ER PPC","2x LRM 15","2x Medium Pulse Laser"],"hs":"14 IS Double"},{"n":"HGN-732 (Jorgensson)","r":"Sniper","d":[4,5,5,0],"a":9,"s":7,"o":1,"b":"CASE,IF1,OVL","m":[3,5,3],"pv":52,"bv":2682,"e":"Early Succession War","f":["ComStar","Mercenaries","WordOfBlake"],"w":["2x ER Large Laser","1x Gauss Rifle","1x LRM 20"],"hs":"13 IS Double"},{"n":"HGN-733","r":"Juggernaut","d":[3,3,2,0],"a":9,"s":7,"o":1,"b":"IF1","m":[3,5,3],"pv":44,"bv":1801,"e":"Early Succession War","f":["FedCom","FreeRasalhague","Kurita","StIvesCompact"],"w":["1x SRM 6","1x AC/10","1x LRM 20","2x Medium Laser"],"hs":"13 Single"}]},{"c":"Highlander IIC","t":90,"tech":"C","v":[{"n":"2","r":"Juggernaut","d":[7,6,3,0],"a":9,"s":7,"o":4,"b":"CASE,ECM","m":[3,5,3],"pv":57,"bv":2928,"e":"Jihad","f":["ClanWolf"],"w":["1x Streak SRM 6","6x AP Gauss Rifle","1x Gauss Rifle","3x ER Medium Laser","3x ATM 6"],"hs":"11 Laser"},{"n":"3","r":"Missile Boat","d":[6,6,3,0],"a":9,"s":7,"o":1,"b":"CASE,ECM,FLK1/1/1,IF1","m":[3,5,3],"pv":56,"bv":3001,"e":"Jihad","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf"],"w":["2x Streak SRM 6","1x HAG/20","3x Medium Pulse Laser","1x LRM 20"],"hs":"12 Clan Double"},{"n":"4","r":"Missile Boat","d":[7,7,5,0],"a":9,"s":7,"o":1,"b":"CASEII,IF1","m":[3,5,3],"pv":59,"bv":2958,"e":"Dark Age","f":["ClanHellsHorses"],"w":["2x ATM 6","1x Gauss Rifle","3x ER Medium Laser","1x LRM 20"],"hs":"12 Clan Double"}]},{"c":"Hunchback","t":50,"tech":"IS","v":[{"n":"HBK-4G","r":"Juggernaut","d":[4,3,0,0],"a":5,"s":4,"o":0,"b":"AC2/2/-","m":[4,6,0],"pv":28,"bv":1041,"e":"Star League","f":["ClanCoyote","ClanSmokeJaguar","ClanStarAdder","Kurita","Liao","Marik","StIvesCompact"],"w":["2x Medium Laser","1x AC/20","1x Small Laser"],"hs":"13 Single"},{"n":"HBK-4H","r":"Juggernaut","d":[4,3,0,0],"a":5,"s":4,"o":0,"b":"AC1/1/-","m":[4,6,0],"pv":28,"bv":1067,"e":"Early Succession War","f":["Canopus","Davion","FedSuns","Liao","Marian","StIvesCompact"],"w":["4x Medium Laser","1x AC/10","1x Small Laser"],"hs":"13 Single"},{"n":"HBK-4J","r":"Missile Boat","d":[3,3,2,0],"a":5,"s":4,"o":1,"b":"IF1","m":[4,6,0],"pv":31,"bv":1143,"e":"Early Succession War","f":["Mercenaries","StIvesCompact"],"w":["5x Medium Laser","2x LRM 10","1x Small Laser"],"hs":"14 Single"},{"n":"HBK-4N","r":"Brawler","d":[3,3,2,0],"a":5,"s":4,"o":1,"b":"IF1","m":[4,6,0],"pv":31,"bv":1087,"e":"Late Succession War - LosTech","f":["Davion","FedSuns","Mercenaries","StIvesCompact"],"w":["4x Medium Laser","1x AC/5","2x LRM 5","1x Small Laser"],"hs":"13 Single"},{"n":"HBK-4P","r":"Juggernaut","d":[5,4,0,0],"a":5,"s":4,"o":0,"b":"ENE","m":[4,6,0],"pv":31,"bv":1138,"e":"Late Succession War - LosTech","f":["Liao","StIvesCompact"],"w":["8x Medium Laser","1x Small Laser"],"hs":"23 Single"}]},{"c":"Hunchback IIC","t":50,"tech":"C","v":[{"n":"2","r":"Ambusher","d":[4,4,0,0],"a":4,"s":3,"o":4,"b":"ENE","m":[4,6,4],"pv":29,"bv":1869,"e":"Clan Invasion","f":["ClanBloodSpirit"],"w":["4x Heavy Large Laser","2x Medium Pulse Laser"],"hs":"19 Clan Double"},{"n":"3","r":"Brawler","d":[6,5,3,0],"a":3,"s":3,"o":2,"b":"CASE","m":[4,6,4],"pv":33,"bv":1951,"e":"Civil War","f":["ClanCoyote","ClanSteelViper"],"w":["3x ATM 12","3x ER Medium Laser"],"hs":"12 Clan Double"},{"n":"4","r":"Brawler","d":[5,5,3,0],"a":4,"s":3,"o":0,"b":"CASE,ECM","m":[4,6,4],"pv":35,"bv":2097,"e":"Jihad","f":["ClanDiamondShark","ClanSteelViper"],"w":["2x Rotary AC/5","2x ER Medium Laser"],"hs":"12 Clan Double"},{"n":"5","r":"Ambusher","d":[4,4,0,0],"a":3,"s":3,"o":0,"b":"CASE, FLK2/2/-","m":[4,6,4],"pv":25,"bv":1534,"e":"Late Republic","f":["ClanJadeFalcon","StarLeague"],"w":["2x LB 20-X AC","2x Medium Pulse Laser"],"hs":"10 Clan Double"}]},{"c":"Hussar","t":30,"tech":"IS","v":[{"n":"HSR-200-D","r":"Scout","d":[1,1,1,0],"a":1,"s":3,"o":0,"b":"ENE","m":[9,14,0],"pv":18,"bv":636,"e":"Star League","f":["Davion","FedCom","FedSuns","Kurita","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["1x ER Large Laser"],"hs":"10 IS Double"},{"n":"HSR-200-Db","r":"Scout","d":[1,1,1,0],"a":3,"s":1,"o":0,"b":"ECM,ENE,PRB,RCN","m":[9,14,0],"pv":26,"bv":934,"e":"Star League","f":["Mercenaries"],"w":["1x ER Large Laser"],"hs":"10 IS Double"},{"n":"HSR-300-D","r":"Scout","d":[1,1,0,0],"a":1,"s":3,"o":0,"b":"ENE","m":[9,14,0],"pv":17,"bv":543,"e":"Late Succession War - Renaissance","f":["Kurita","Mercenaries"],"w":["1x Large Laser"],"hs":"10 Single"},{"n":"HSR-350-D","r":"Striker","d":[2,2,0,0],"a":1,"s":3,"o":0,"b":"ENE","m":[8,12,0],"pv":22,"bv":731,"e":"Late Succession War - Renaissance","f":["Kurita","Mercenaries"],"w":["2x Medium Laser","1x Large Laser"],"hs":"10 Single"},{"n":"HSR-400-D","r":"Scout","d":[1,1,1,0],"a":2,"s":1,"o":0,"b":"FLK1/1/1","m":[8,12,0],"pv":18,"bv":611,"e":"Clan Invasion","f":["FedCom","Mercenaries","StIvesCompact"],"w":["1x LB 10-X AC"],"hs":"10 Single"}]},{"c":"JagerMech","t":65,"tech":"IS","v":[{"n":"JM6-S","r":"Sniper","d":[3,3,2,0],"a":3,"s":5,"o":0,"b":"AC1/1/1","m":[4,6,0],"pv":26,"bv":901,"e":"Star League","f":["Davion","FedSuns","Kurita","Liao","Mercenaries","StIvesCompact"],"w":["2x AC/5","2x AC/2","2x Medium Laser"],"hs":"10 Single"},{"n":"JM6-A","r":"Missile Boat","d":[2,2,2,0],"a":4,"s":5,"o":1,"b":"IF1","m":[4,6,0],"pv":27,"bv":1122,"e":"Star League","f":["Davion","FedSuns","Kurita","Marik"],"w":["2x LRM 15","2x AC/2","2x Medium Laser"],"hs":"10 Single"},{"n":"JM6-DD","r":"Sniper","d":[3,3,2,0],"a":4,"s":3,"o":1,"b":"CASE","m":[4,6,0],"pv":27,"bv":965,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","FreeRasalhague","Kurita","Liao","LyranAlliance","Mercenaries","Outworlds","StIvesCompact","Steiner"],"w":["2x Ultra AC/5","2x AC/2","2x Medium Pulse Laser"],"hs":"10 Single"},{"n":"JM6-DG","r":"Sniper","d":[4,4,3,0],"a":4,"s":3,"o":0,"b":"CASE","m":[4,6,0],"pv":30,"bv":1625,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Kurita","Liao","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["2x Gauss Rifle","2x Medium Laser"],"hs":"10 Single"},{"n":"JM7-D","r":"Sniper","d":[4,4,4,0],"a":7,"s":3,"o":1,"b":"CASE","m":[4,6,0],"pv":38,"bv":1500,"e":"Clan Invasion","f":["Davion","FedSuns","StIvesCompact"],"w":["2x ER Large Laser","2x Ultra AC/5","2x Medium Pulse Laser"],"hs":"13 IS Double"}]},{"c":"JagerMech III","t":65,"tech":"IS","v":[{"n":"JM6-D3","r":"Sniper","d":[3,4,3,0],"a":6,"s":3,"o":0,"b":"","m":[5,8,0],"pv":39,"bv":1537,"e":"Clan Invasion","f":["Davion","FedSuns","Kurita","LyranAlliance","StIvesCompact","Steiner"],"w":["2x PPC","2x Ultra AC/2","2x Medium Laser"],"hs":"12 IS Double"},{"n":"JM6-D4","r":"Skirmisher","d":[4,4,3,0],"a":7,"s":3,"o":1,"b":"ENE","m":[5,8,0],"pv":43,"bv":1831,"e":"Jihad","f":["Davion","FedSuns"],"w":["2x PPC","2x Light PPC","4x Medium Laser"],"hs":"16 IS Double"}]},{"c":"Javelin","t":30,"tech":"IS","v":[{"n":"JVN-10N","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"SRM2/2","m":[6,9,6],"pv":19,"bv":594,"e":"Star League","f":["Canopus","Davion","FedSuns","FreeRasalhague","Liao","Marian","Outworlds","StIvesCompact"],"w":["2x SRM 6"],"hs":"10 Single"},{"n":"JVN-10A","r":"Striker","d":[0,1,1,0],"a":2,"s":3,"o":0,"b":"IF1","m":[6,9,6],"pv":17,"bv":653,"e":"Star League","f":["Davion","FedSuns","FreeRasalhague","Mercenaries","Outworlds","StIvesCompact"],"w":["1x LRM 15"],"hs":"10 Single"},{"n":"JVN-10F 'Fire Javelin'","r":"Striker","d":[2,2,0,0],"a":3,"s":3,"o":0,"b":"ENE","m":[6,9,6],"pv":22,"bv":835,"e":"Early Succession War","f":["Davion","FedSuns","Liao","Mercenaries","StIvesCompact"],"w":["4x Medium Laser"],"hs":"12 Single"},{"n":"JVN-10P","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"","m":[6,9,6],"pv":19,"bv":590,"e":"Late Succession War - Renaissance","f":["Canopus","Davion","FedCom","FedSuns","Liao","Marian","Mercenaries","StIvesCompact"],"w":["2x Streak SRM 2","1x SRM 6"],"hs":"10 Single"},{"n":"JVN-11A 'Fire Javelin'","r":"Striker","d":[4,4,0,0],"a":3,"s":3,"o":0,"b":"ENE","m":[6,9,6],"pv":30,"bv":1073,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","Mercenaries","StIvesCompact"],"w":["7x Medium Laser"],"hs":"10 IS Double"}]},{"c":"Jenner","t":35,"tech":"IS","v":[{"n":"JR7-A","r":"Scout","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"ENE,JMPW1","m":[7,11,5],"pv":20,"bv":712,"e":"Star League","f":["Kurita","Mercenaries"],"w":["1x Large Laser"],"hs":"12 Single"},{"n":"JR7-F","r":"Striker","d":[2,2,0,0],"a":4,"s":3,"o":0,"b":"ENE,JMPW1","m":[7,11,5],"pv":32,"bv":1011,"e":"Early Succession War","f":["Kurita","Mercenaries"],"w":["4x Medium Laser"],"hs":"10 Single"},{"n":"JR7-D","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":1,"b":"JMPW1","m":[7,11,5],"pv":26,"bv":875,"e":"Early Succession War","f":["ClanNovacat","Davion","FedSuns","Kurita","Liao","Mercenaries","Outworlds","StIvesCompact"],"w":["4x Medium Laser","1x SRM 4"],"hs":"10 Single"},{"n":"JR7-F (Smith)","r":"Striker","d":[2,2,0,0],"a":4,"s":3,"o":1,"b":"ENE","m":[7,11,0],"pv":33,"bv":1070,"e":"Late Succession War - Renaissance","f":["ComStar","Kurita","Mercenaries"],"w":["6x Medium Laser"],"hs":"10 Single"},{"n":"JR7-K (Grace)","r":"Scout","d":[1,1,0,0],"a":3,"s":3,"o":0,"b":"SNARC,JMPW1","m":[7,11,5],"pv":25,"bv":702,"e":"Late Succession War - Renaissance","f":["ComStar","Kurita","Mercenaries"],"w":["2x Medium Laser","1x Narc"],"hs":"10 Single"}]},{"c":"Jenner IIC","t":35,"tech":"C","v":[{"n":"2","r":"Striker","d":[2,2,2,0],"a":2,"s":2,"o":0,"b":"CASE,IF0*","m":[9,14,9],"pv":26,"bv":1406,"e":"Late Succession War - Renaissance","f":["ClanJadeFalcon","ClanNovacat","ClanStarAdder","Kurita","StIvesCompact"],"w":["1x Small Pulse Laser","1x ER Large Laser","1x LRM 5"],"hs":"10 Clan Double"},{"n":"3","r":"Striker","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"CASE,SNARC","m":[9,14,7],"pv":25,"bv":788,"e":"Late Succession War - Renaissance","f":["ClanHellsHorses","ClanNovacat","ClanStarAdder","Kurita","StIvesCompact"],"w":["4x Small Pulse Laser","1x Narc"],"hs":"10 Clan Double"},{"n":"4","r":"Striker","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"CASE","m":[9,14,7],"pv":24,"bv":1052,"e":"Clan Invasion","f":["ClanDiamondShark","ClanNovacat","Kurita"],"w":["2x ATM 3","1x Streak SRM 4"],"hs":"10 Clan Double"},{"n":"5","r":"Striker","d":[4,4,0,0],"a":2,"s":2,"o":1,"b":"CASE,LPRB,RCN","m":[9,14,7],"pv":38,"bv":1440,"e":"Dark Age","f":["ClanNovacat","Kurita","StIvesCompact","StarLeague"],"w":["4x Improved Heavy Medium Laser","1x SRM 6"],"hs":"11 Clan Double"}]},{"c":"King Crab","t":100,"tech":"IS","v":[{"n":"KGC-000","r":"Juggernaut","d":[3,3,1,0],"a":10,"s":8,"o":2,"b":"AC2/2/-,CASE,IF1","m":[3,5,0],"pv":46,"bv":1906,"e":"Star League","f":["Davion","FedSuns","Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x AC/20","1x LRM 15","1x Large Laser"],"hs":"15 Single"},{"n":"KGC-000b","r":"Juggernaut","d":[6,6,1,0],"a":10,"s":8,"o":0,"b":"AC4/4/-,CASE,IF1","m":[3,5,0],"pv":54,"bv":2039,"e":"Star League","f":["ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanWolf","Kurita","StIvesCompact","WordOfBlake"],"w":["2x AC/20","1x LRM 15","1x Large Laser"],"hs":"12 IS Double"},{"n":"KGC-010","r":"Sniper","d":[3,4,3,0],"a":10,"s":8,"o":1,"b":"CASE,FLK1/1/1,OVL,SRM1/1","m":[3,5,0],"pv":49,"bv":2181,"e":"Star League","f":["Mercenaries"],"w":["2x LB 10-X AC","2x PPC","2x SRM 6"],"hs":"10 IS Double"},{"n":"KGC-0000","r":"Juggernaut","d":[3,3,1,0],"a":9,"s":8,"o":2,"b":"AC2/2/-,IF1","m":[3,5,0],"pv":44,"bv":1810,"e":"Early Succession War","f":["Davion","FedCom","FedSuns","Kurita","LyranAlliance","Marik","Mercenaries","Steiner"],"w":["2x AC/20","1x LRM 15","1x Large Laser"],"hs":"15 Single"},{"n":"KGC-001","r":"Juggernaut","d":[4,4,4,0],"a":10,"s":4,"o":2,"b":"CASE,IF1","m":[3,5,0],"pv":48,"bv":2221,"e":"Clan Invasion","f":["Canopus","Liao","StIvesCompact"],"w":["2x Gauss Rifle","1x LRM 15","2x Streak SRM 2","1x Large Pulse Laser"],"hs":"13 Single"}]},{"c":"Kingfisher","t":90,"tech":"C","v":[{"n":"A","r":"Brawler","d":[5,5,3,0],"a":9,"s":7,"o":0,"b":"CASE,FLK1/1/1,OMNI","m":[4,6,0],"pv":49,"bv":2261,"e":"Early Succession War","f":["ClanBloodSpirit","ClanDiamondShark","ClanGhostBear","ClanNovacat","ClanSmokeJaguar","ClanSteelViper","Liao","StIvesCompact"],"w":["1x ER Medium Laser","1x Medium Pulse Laser","1x LB 10-X AC","1x SRM 6","1x ER Small Laser","1x ER PPC"],"hs":"17 Clan Double"},{"n":"B","r":"Brawler","d":[5,5,1,0],"a":9,"s":7,"o":2,"b":"AMS,CASE,OMNI","m":[4,6,0],"pv":49,"bv":2472,"e":"Early Succession War","f":["ClanBloodSpirit","ClanDiamondShark","ClanGhostBear","ClanNovacat","ClanSmokeJaguar","ClanSteelViper","Liao","StIvesCompact"],"w":["1x ER Large Laser","4x ER Medium Laser","1x ER Small Laser","1x Ultra AC/20","1x Anti-Missile System"],"hs":"17 Clan Double"},{"n":"C","r":"Brawler","d":[6,6,3,0],"a":9,"s":7,"o":0,"b":"ENE,OMNI","m":[4,6,0],"pv":52,"bv":2644,"e":"Early Succession War","f":["ClanBloodSpirit","ClanDiamondShark","ClanGhostBear","ClanNovacat","ClanSmokeJaguar","ClanSteelViper","Liao","StIvesCompact"],"w":["2x ER PPC","4x ER Medium Laser"],"hs":"25 Clan Double"},{"n":"D","r":"Sniper","d":[4,4,4,0],"a":9,"s":7,"o":1,"b":"CASE,OMNI,OVL","m":[4,6,0],"pv":48,"bv":2364,"e":"Early Succession War","f":["ClanBloodSpirit","ClanDiamondShark","ClanGhostBear","ClanNovacat","ClanSmokeJaguar","ClanSteelViper","Liao","StIvesCompact"],"w":["3x ER Large Laser","1x Ultra AC/10"],"hs":"17 Clan Double"},{"n":"Prime","r":"Brawler","d":[6,6,3,0],"a":9,"s":7,"o":1,"b":"CASE,IF1,OMNI","m":[4,6,0],"pv":54,"bv":2401,"e":"Early Succession War","f":["ClanBloodSpirit","ClanDiamondShark","ClanGhostBear","ClanNovacat","ClanSmokeJaguar","ClanSteelViper","Liao","StIvesCompact"],"w":["1x Streak SRM 6","1x ER Small Laser","2x Large Pulse Laser","1x LRM 10","2x Medium Pulse Laser"],"hs":"17 Clan Double"}]},{"c":"Koshi","t":25,"tech":"C","v":[{"n":"A","r":"Scout","d":[1,0,0,0],"a":2,"s":1,"o":0,"b":"AMS,CASE,OMNI,PRB,RCN,TAG,JMPW1","m":[7,11,6],"pv":18,"bv":608,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Kurita","Liao","StIvesCompact"],"w":["1x TAG","2x Anti-Missile System","1x Flamer","2x Machine Gun"],"hs":"10 Clan Double"},{"n":"B","r":"Striker","d":[4,4,0,0],"a":2,"s":1,"o":0,"b":"CASE,JMPW1,OMNI,PRB,RCN,SRM2/2","m":[7,11,6],"pv":35,"bv":1209,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Kurita","Liao","StIvesCompact"],"w":["2x ER Medium Laser","2x SRM 6","1x ER Small Laser"],"hs":"10 Clan Double"},{"n":"C","r":"Striker","d":[2,2,1,0],"a":2,"s":1,"o":0,"b":"AMS,CASE,ECM,OMNI,PRB,RCN,JMPW1","m":[7,11,6],"pv":29,"bv":1320,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Kurita","Liao","StIvesCompact"],"w":["1x Anti-Missile System","1x ER Large Laser","1x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"D","r":"Striker","d":[2,2,0,0],"a":2,"s":1,"o":0,"b":"CASE,OMNI,PRB,RCN,JMPW1","m":[7,11,6],"pv":25,"bv":842,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Kurita","Liao","StIvesCompact"],"w":["1x Ultra AC/2","1x ER Medium Laser","1x ER Small Laser"],"hs":"10 Clan Double"},{"n":"Prime","r":"Scout","d":[2,2,1,0],"a":2,"s":1,"o":0,"b":"CASE,IF1,OMNI,PRB,RCN,JMPW1","m":[7,11,6],"pv":27,"bv":871,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Kurita","Liao","StIvesCompact"],"w":["1x LRM 10","1x Streak SRM 4","2x Machine Gun"],"hs":"10 Clan Double"}]},{"c":"Koshi (Standard)","t":25,"tech":"C","v":[{"n":"2","r":"Striker","d":[3,3,0,0],"a":2,"s":1,"o":0,"b":"CASE,LTAG,JMPW1","m":[7,11,6],"pv":27,"bv":948,"e":"Early Republic","f":["Davion","FedSuns","Kurita","Liao","StIvesCompact"],"w":["2x Streak SRM 6","1x Light TAG"],"hs":"10 Clan Double"},{"n":"3","r":"Scout","d":[4,0,0,0],"a":2,"s":1,"o":0,"b":"ECM,ENE,LTAG,PRB,RCN,JMPW1","m":[7,11,6],"pv":26,"bv":777,"e":"Early Republic","f":["Davion","FedSuns","Kurita","Liao","StIvesCompact"],"w":["6x Heavy Small Laser","1x Light TAG"],"hs":"11 Clan Double"}]},{"c":"Lancelot","t":60,"tech":"IS","v":[{"n":"LNC25-01","r":"Skirmisher","d":[3,3,1,0],"a":5,"s":3,"o":1,"b":"ENE","m":[6,9,0],"pv":33,"bv":1422,"e":"Star League","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x Large Laser","1x PPC","1x Medium Laser"],"hs":"13 IS Double"},{"n":"LNC25-05","r":"Skirmisher","d":[3,3,1,0],"a":5,"s":3,"o":0,"b":"","m":[6,9,0],"pv":32,"bv":1365,"e":"Star League","f":["Mercenaries"],"w":["2x Large Laser","4x Machine Gun","1x PPC"],"hs":"11 IS Double"},{"n":"LNC25-01X","r":"Sniper","d":[3,3,2,0],"a":5,"s":3,"o":1,"b":"ENE,OVL,JMPW1","m":[6,9,4],"pv":34,"bv":1659,"e":"Star League","f":["ComStar","Mercenaries"],"w":["2x ER Large Laser","1x PPC","1x Medium Laser"],"hs":"13 IS Double"},{"n":"C","r":"Skirmisher","d":[4,4,4,0],"a":5,"s":3,"o":0,"b":"ENE","m":[6,9,0],"pv":39,"bv":1960,"e":"Early Succession War","f":["ClanFireMandrill","ClanGhostBear","ClanIceHellion"],"w":["3x Large Pulse Laser"],"hs":"16 Clan Double"},{"n":"C 2","r":"Skirmisher","d":[4,3,4,0],"a":5,"s":3,"o":1,"b":"ENE","m":[6,9,0],"pv":48,"bv":2571,"e":"Early Succession War","f":["ClanFireMandrill","ClanIceHellion"],"w":["2x ER Large Laser","1x ER PPC","2x Flamer"],"hs":"17 Clan Double"}]},{"c":"Linebacker","t":65,"tech":"C","v":[{"n":"A","r":"Sniper","d":[4,4,4,0],"a":6,"s":4,"o":1,"b":"CASE,IF1,OMNI","m":[6,9,0],"pv":44,"bv":2264,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StarLeague"],"w":["2x ER Large Laser","1x LRM 15","2x ER Medium Laser","1x LRM 5"],"hs":"14 Clan Double"},{"n":"B","r":"Skirmisher","d":[4,5,2,0],"a":6,"s":4,"o":0,"b":"CASE,OMNI","m":[6,9,0],"pv":43,"bv":2048,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StarLeague"],"w":["3x ER Medium Laser","1x ER Small Laser","1x Gauss Rifle"],"hs":"14 Clan Double"},{"n":"C","r":"Skirmisher","d":[5,4,2,0],"a":6,"s":4,"o":0,"b":"CASE,OMNI,REAR1/1/-","m":[6,9,0],"pv":41,"bv":2075,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StarLeague"],"w":["1x ER Large Laser","4x ER Medium Laser","1x Ultra AC/5","2x Machine Gun","1x Flamer"],"hs":"14 Clan Double"},{"n":"D","r":"Skirmisher","d":[7,7,0,0],"a":6,"s":4,"o":0,"b":"CASE,OMNI,REAR1/1/-","m":[6,9,0],"pv":50,"bv":2039,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StarLeague"],"w":["4x Streak SRM 6","2x ER Medium Laser","1x ER Small Laser"],"hs":"14 Clan Double"},{"n":"Prime","r":"Skirmisher","d":[4,4,4,0],"a":6,"s":4,"o":1,"b":"CASE,IF0*,OMNI,REAR1/1/-","m":[6,9,0],"pv":44,"bv":2390,"e":"Clan Invasion","f":["ClanCoyote","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StarLeague"],"w":["2x ER PPC","1x LRM 5","1x Streak SRM 4","1x ER Small Laser"],"hs":"14 Clan Double"}]},{"c":"Locust","t":20,"tech":"IS","v":[{"n":"LCT-1V","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"","m":[8,12,0],"pv":18,"bv":432,"e":"Age of War","f":["Davion","FedSuns","Kurita","Liao","Marik","StIvesCompact"],"w":["2x Machine Gun","1x Medium Laser"],"hs":"10 Single"},{"n":"LCT-1S","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"","m":[8,12,0],"pv":18,"bv":440,"e":"Age of War","f":["FedCom","Mercenaries","StIvesCompact"],"w":["2x SRM 2","1x Medium Laser"],"hs":"10 Single"},{"n":"LCT-1M","r":"Missile Boat","d":[1,2,1,0],"a":1,"s":2,"o":0,"b":"IF1","m":[8,12,0],"pv":21,"bv":424,"e":"Star League","f":["Davion","FedSuns","Mercenaries"],"w":["2x LRM 5","1x Medium Laser"],"hs":"10 Single"},{"n":"LCT-1Vb","r":"Striker","d":[3,2,0,0],"a":2,"s":1,"o":0,"b":"ENE","m":[8,12,0],"pv":23,"bv":642,"e":"Star League","f":["ClanDiamondShark","ClanIceHellion","FreeRasalhague","Marik","Mercenaries","StIvesCompact"],"w":["2x Medium Pulse Laser","2x Small Pulse Laser","1x Medium Laser"],"hs":"10 IS Double"},{"n":"LCT-1E","r":"Scout","d":[2,1,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[8,12,0],"pv":19,"bv":553,"e":"Early Succession War","f":["Canopus","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanWolf","Davion","FedCom","FedSuns","FreeRasalhague","Kurita","Liao","LyranAlliance","Marian","Marik","Mercenaries","StIvesCompact","StarLeague","Steiner"],"w":["2x Medium Laser","2x Small Laser"],"hs":"10 Single"}]},{"c":"Locust IIC","t":25,"tech":"C","v":[{"n":"2","r":"Striker","d":[3,3,0,0],"a":3,"s":2,"o":0,"b":"CASE","m":[8,12,0],"pv":32,"bv":937,"e":"Early Succession War","f":["ClanIceHellion","ClanJadeFalcon"],"w":["4x Streak SRM 2","1x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"3","r":"Striker","d":[2,2,1,0],"a":3,"s":2,"o":0,"b":"ENE","m":[8,12,0],"pv":28,"bv":980,"e":"Early Succession War","f":["ClanSmokeJaguar","ClanSteelViper","Liao","Marik","StIvesCompact"],"w":["2x Small Pulse Laser","1x ER Large Laser"],"hs":"10 Clan Double"},{"n":"5","r":"Striker","d":[2,2,0,0],"a":3,"s":2,"o":0,"b":"CASE","m":[8,12,0],"pv":27,"bv":878,"e":"Clan Invasion","f":["ClanCoyote","ClanGhostBear","ClanHellsHorses","ClanWolf"],"w":["2x ATM 3","1x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"4","r":"Scout","d":[5,1,0,0],"a":3,"s":2,"o":0,"b":"ENE","m":[8,12,0],"pv":26,"bv":795,"e":"Civil War","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf"],"w":["6x Heavy Small Laser","1x ER Medium Laser"],"hs":"12 Clan Double"},{"n":"6","r":"Scout","d":[3,1,0,0],"a":3,"s":2,"o":0,"b":"CASE","m":[8,12,0],"pv":24,"bv":776,"e":"Jihad","f":["ClanGhostBear","ClanWolf"],"w":["6x Heavy Machine Gun","2x Heavy Machine Gun Array","1x ER Medium Laser"],"hs":"10 Clan Double"}]},{"c":"Loki","t":65,"tech":"C","v":[{"n":"A","r":"Striker","d":[4,4,4,0],"a":4,"s":4,"o":1,"b":"CASE,IF1,OMNI,PRB,RCN,SNARC","m":[5,8,0],"pv":43,"bv":1948,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","1x Ultra AC/5","1x Narc","1x LRM 20","2x Machine Gun","1x ER Medium Laser"],"hs":"13 Clan Double"},{"n":"B","r":"Striker","d":[4,4,2,0],"a":4,"s":4,"o":0,"b":"CASE,FLK0*/0*/0*,OMNI","m":[5,8,0],"pv":35,"bv":1592,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x LB 5-X AC","1x Gauss Rifle","1x ER Small Laser","2x SRM 6"],"hs":"13 Clan Double"},{"n":"Prime","r":"Striker","d":[4,4,4,0],"a":4,"s":4,"o":3,"b":"AMS,CASE,ECM,OMNI,PRB,RCN","m":[5,8,0],"pv":45,"bv":2654,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER PPC","3x ER Medium Laser","1x Streak SRM 6","2x Machine Gun","1x Anti-Missile System"],"hs":"13 Clan Double"},{"n":"M","r":"Sniper","d":[5,5,4,0],"a":4,"s":4,"o":1,"b":"CASE,OMNI","m":[5,8,0],"pv":42,"bv":2200,"e":"Clan Invasion","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","1x Gauss Rifle","1x Streak SRM 6","1x SRM 6"],"hs":"13 Clan Double"},{"n":"C","r":"Striker","d":[5,5,2,0],"a":4,"s":4,"o":1,"b":"CASE,FLK1/1/-,OMNI","m":[5,8,0],"pv":40,"bv":2076,"e":"Clan Invasion","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x ER Large Laser","2x ER Small Laser","1x ATM 6","2x ER Medium Laser","1x LB 20-X AC"],"hs":"13 Clan Double"}]},{"c":"Loki Mk II","t":65,"tech":"C","v":[{"n":"(Prime)","r":"Sniper","d":[5,6,5,0],"a":6,"s":4,"o":0,"b":"CASE,OMNI","m":[4,6,0],"pv":42,"bv":2189,"e":"Late Republic","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact"],"w":["2x Gauss Rifle","2x ER Large Laser","1x Streak SRM 4"],"hs":"12 Clan Double"},{"n":"A","r":"Brawler","d":[5,5,4,0],"a":6,"s":4,"o":3,"b":"AECM,CASE,FLK0*/0*/1,OMNI","m":[4,6,0],"pv":44,"bv":2249,"e":"Late Republic","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact"],"w":["2x ER PPC","2x Medium Pulse Laser","1x LB 10-X AC","2x Improved Heavy Medium Laser","2x AP Gauss Rifle"],"hs":"16 Clan Double"},{"n":"B","r":"Brawler","d":[3,3,1,0],"a":6,"s":4,"o":2,"b":"ARTLTC-1,CASE,OMNI","m":[4,6,0],"pv":44,"bv":1798,"e":"Late Republic","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact"],"w":["1x Long Tom Cannon","1x ER Large Laser","4x Medium Pulse Laser"],"hs":"15 Clan Double"},{"n":"T","r":"Brawler","d":[7,7,4,0],"a":6,"s":4,"o":0,"b":"CASE,OMNI","m":[4,6,0],"pv":54,"bv":2077,"e":"Dark Age","f":["ClanHellsHorses","ClanJadeFalcon","Liao","StIvesCompact"],"w":["2x Ultra AC/10","2x Improved Heavy Medium Laser","1x SRM 4"],"hs":"14 Clan Double"},{"n":"F","r":"Sniper","d":[5,5,5,0],"a":6,"s":4,"o":1,"b":"CASE,OMNI,OVL","m":[4,6,0],"pv":41,"bv":2512,"e":"Dark Age","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact"],"w":["4x ER PPC"],"hs":"20 Clan Double"}]},{"c":"Loki Mk II (Hel)","t":65,"tech":"C","v":[{"n":"C","r":"Missile Boat","d":[10,7,4,0],"a":6,"s":4,"o":1,"b":"CASE,OMNI","m":[4,6,0],"pv":49,"bv":2214,"e":"Late Republic","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact"],"w":["4x ATM 12"],"hs":"12 Clan Double"},{"n":"D","r":"Skirmisher","d":[3,3,2,0],"a":6,"s":4,"o":2,"b":"CASE,HT2/2/2,IF2,JMPS1,OMNI,OVL","m":[4,6,6],"pv":40,"bv":2370,"e":"Dark Age","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact"],"w":["2x Improved Heavy Medium Laser","2x LRM 15","2x Plasma Cannon","1x ER Large Laser"],"hs":"12 Clan Double"},{"n":"E","r":"Brawler","d":[5,5,5,0],"a":6,"s":4,"o":4,"b":"CASE,OMNI","m":[4,6,0],"pv":43,"bv":2443,"e":"Dark Age","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact"],"w":["2x ER Large Laser","3x ER Medium Laser","1x Rotary AC/5","2x Streak SRM 6"],"hs":"14 Clan Double"}]},{"c":"Longbow","t":85,"tech":"IS","v":[{"n":"LGB-0C","r":"Missile Boat","d":[3,3,3,0],"a":5,"s":7,"o":1,"b":"IF2,LRM1/2/2","m":[3,5,0],"pv":36,"bv":1295,"e":"Age of War","f":["Mercenaries"],"w":["2x LRM 20","2x Medium Laser","1x Small Laser"],"hs":"15 Single"},{"n":"LGB-0W","r":"Missile Boat","d":[2,3,3,0],"a":5,"s":7,"o":0,"b":"IF3,LRM1/3/3","m":[4,6,0],"pv":36,"bv":1337,"e":"Age of War","f":["Kurita","Liao","Marik","StIvesCompact"],"w":["2x LRM 20","2x LRM 5","1x Small Laser"],"hs":"13 Single"},{"n":"LGB-0W2","r":"Missile Boat","d":[2,3,3,0],"a":6,"s":7,"o":0,"b":"IF3,LRM1/3/3","m":[4,6,0],"pv":38,"bv":1410,"e":"Age of War","f":["Kurita","Liao","Marik","StIvesCompact"],"w":["2x LRM 20","2x LRM 5"],"hs":"13 Single"},{"n":"LGB-7Q","r":"Missile Boat","d":[3,4,3,0],"a":8,"s":7,"o":0,"b":"IF3,LRM2/3/3","m":[3,5,0],"pv":45,"bv":1618,"e":"Star League","f":["ClanSteelViper","ClanWolverine","Davion","FedSuns","FreeRasalhague","Liao","Marik","Outworlds","StIvesCompact"],"w":["2x LRM 20","2x LRM 5","2x Medium Laser"],"hs":"22 Single"},{"n":"LGB-8C","r":"Missile Boat","d":[3,4,3,0],"a":8,"s":7,"o":0,"b":"IF3,LRM2/3/3,REAR1/1/-","m":[3,5,0],"pv":45,"bv":1653,"e":"Star League","f":["Davion","FedSuns","FreeRasalhague","Liao","Marik","Outworlds","StIvesCompact"],"w":["2x LRM 20","4x Medium Laser","2x LRM 5"],"hs":"20 Single"}]},{"c":"Mad Cat","t":75,"tech":"C","v":[{"n":"A","r":"Skirmisher","d":[7,7,3,0],"a":8,"s":4,"o":1,"b":"CASE,OMNI","m":[5,8,0],"pv":59,"bv":2854,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanJadeFalcon","ClanNovacat","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER PPC","3x Medium Pulse Laser","1x Streak SRM 6","1x ER Small Laser"],"hs":"20 Clan Double"},{"n":"B","r":"Sniper","d":[4,4,4,0],"a":8,"s":4,"o":0,"b":"CASE,IF1,OMNI","m":[5,8,0],"pv":48,"bv":2224,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanJadeFalcon","ClanNovacat","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Large Pulse Laser","1x Small Pulse Laser","1x Gauss Rifle","1x LRM 10","1x SRM 4"],"hs":"15 Clan Double"},{"n":"C","r":"Sniper","d":[4,4,4,0],"a":8,"s":4,"o":1,"b":"AMS,CASE,IF1,LRM1/1/1,OMNI,OVL","m":[5,8,0],"pv":50,"bv":2500,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanJadeFalcon","ClanNovacat","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","1x Ultra AC/5","2x LRM 15","1x Anti-Missile System","1x ER Medium Laser"],"hs":"15 Clan Double"},{"n":"D","r":"Skirmisher","d":[5,5,3,0],"a":8,"s":4,"o":1,"b":"CASE,OMNI,REAR2/2/-","m":[5,8,0],"pv":51,"bv":2682,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanJadeFalcon","ClanNovacat","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER PPC","4x Streak SRM 6","1x ER Small Laser"],"hs":"15 Clan Double"},{"n":"Prime","r":"Brawler","d":[5,5,4,0],"a":8,"s":4,"o":1,"b":"CASE,IF2,LRM1/1/2,OMNI","m":[5,8,0],"pv":54,"bv":2737,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanJadeFalcon","ClanNovacat","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","2x ER Medium Laser","2x LRM 20","1x Medium Pulse Laser","2x Machine Gun"],"hs":"17 Clan Double"}]},{"c":"Mad Cat III","t":55,"tech":"C","v":[{"n":"X","r":"Missile Boat","d":[5,5,4,0],"a":6,"s":3,"o":1,"b":"CASE,CR,IF2","m":[6,9,0],"pv":48,"bv":2232,"e":"Jihad","f":["ClanDiamondShark","ComStar","Mercenaries"],"w":["2x ER Medium Laser","2x ER Small Laser","2x LRM 20","4x ER Micro Laser"],"hs":"10 Clan Double"},{"n":"(Eve)","r":"Sniper","d":[5,5,4,0],"a":5,"s":3,"o":0,"b":"CASE,IF1,TAG","m":[6,9,0],"pv":44,"bv":2393,"e":"Early Republic","f":["ComStar","Mercenaries"],"w":["2x ER Medium Laser","1x ER PPC","2x LRM 10","1x TAG"],"hs":"14 Clan Double"},{"n":"2","r":"Skirmisher","d":[6,4,0,0],"a":6,"s":3,"o":1,"b":"CASE","m":[6,9,0],"pv":40,"bv":1697,"e":"Early Republic","f":["ClanDiamondShark","ClanNovacat","Liao","StIvesCompact","StarLeague"],"w":["2x Medium Pulse Laser","4x SRM 6","6x Micro Pulse Laser"],"hs":"11 Clan Double"},{"n":"2 (MWDA)","r":"Sniper","d":[4,4,4,0],"a":5,"s":3,"o":2,"b":"CASE,IF2","m":[6,9,5],"pv":42,"bv":2515,"e":"Early Republic","f":["ClanDiamondShark","ClanNovacat","StIvesCompact","StarLeague"],"w":["2x Heavy Medium Laser","2x LRM 20"],"hs":"16 Clan Double"},{"n":"3","r":"Sniper","d":[4,4,4,0],"a":5,"s":3,"o":2,"b":"CASE,IF2","m":[6,9,0],"pv":42,"bv":2515,"e":"Early Republic","f":["ClanDiamondShark","ClanNovacat","StIvesCompact","StarLeague"],"w":["2x ER Medium Laser","1x ER PPC","2x LRM 20"],"hs":"12 Clan Double"}]},{"c":"Mad Cat Mk II","t":90,"tech":"C","v":[{"n":"2","r":"Brawler","d":[7,7,2,0],"a":8,"s":5,"o":1,"b":"CASE,FLK1/1/-","m":[4,6,3],"pv":51,"bv":2822,"e":"Jihad","f":["ClanDiamondShark","ClanNovacat","ClanWolf","Davion","FedCom","FedSuns","Kurita","Liao","StIvesCompact","StarLeague"],"w":["1x LB 20-X AC","1x Gauss Rifle","4x Streak SRM 4","2x ER Medium Laser"],"hs":"13 Clan Double"},{"n":"3","r":"Brawler","d":[6,5,5,0],"a":9,"s":5,"o":3,"b":"CASE,FLK3/2/4,IF1,LPRB,RCN","m":[4,6,0],"pv":56,"bv":3168,"e":"Early Republic","f":["ClanDiamondShark"],"w":["2x HAG/30","4x ER Medium Laser","2x LRM 10"],"hs":"12 Clan Double"},{"n":"Enhanced","r":"Sniper","d":[4,4,4,0],"a":13,"s":5,"o":1,"b":"CASE,CR,IF1,LRM1/1/1","m":[4,6,4],"pv":56,"bv":2732,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","ClanWolf","Davion","FedCom","FedSuns","Kurita","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Pulse Laser","2x ER Medium Laser","2x LRM 10"],"hs":"18 Clan Double"},{"n":"4","r":"Sniper","d":[4,4,4,0],"a":9,"s":5,"o":2,"b":"CASE,IF1,LPRB,LRM1/1/1,OVL,RCN","m":[4,6,4],"pv":51,"bv":2962,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanNovacat","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["4x ER Large Laser","2x LRM 15"],"hs":"20 Clan Double"},{"n":"5","r":"Brawler","d":[4,5,2,0],"a":9,"s":5,"o":0,"b":"CASE,JMPS1,LPRB,RCN,","m":[4,6,6],"pv":52,"bv":2491,"e":"Late Republic","f":["ClanNovacat","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Improved Heavy Large Laser","1x Improved Heavy Medium Laser","1x Gauss Rifle"],"hs":"14 Clan Double"}]},{"c":"Mad Cat Mk IV","t":75,"tech":"C","v":[{"n":"(Prime)","r":"Skirmisher","d":[5,5,3,0],"a":9,"s":3,"o":0,"b":"ARM,CASE,CR,OMNI,REAR2/2/-","m":[5,8,0],"pv":52,"bv":2781,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["2x ER PPC","4x Streak SRM 6"],"hs":"17 Clan Double"},{"n":"A","r":"Skirmisher","d":[6,5,4,0],"a":9,"s":3,"o":2,"b":"ARM,CASE,CR,OMNI","m":[5,8,0],"pv":55,"bv":2413,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["2x ER Large Laser","2x ATM 9","4x Small Pulse Laser"],"hs":"17 Clan Double"},{"n":"B","r":"Skirmisher","d":[6,5,3,0],"a":9,"s":3,"o":0,"b":"ARM,CASEII,CR,FLK2/2/2,OMNI","m":[5,8,0],"pv":53,"bv":2606,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["1x Improved Heavy Large Laser","1x HAG/30","1x ATM 9"],"hs":"15 Clan Double"},{"n":"C","r":"Missile Boat","d":[5,5,3,0],"a":9,"s":3,"o":3,"b":"ARM,CASEII,CR,IF1,OMNI,OVL","m":[5,8,0],"pv":55,"bv":2796,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["2x ER Large Laser","2x ER Medium Laser","2x LRM 15","2x Medium Pulse Laser"],"hs":"15 Clan Double"}]},{"c":"Mad Cat Mk IV PR","t":75,"tech":"C","v":[{"n":"2","r":"Skirmisher","d":[6,5,4,0],"a":8,"s":4,"o":1,"b":"CASE,REAR1/1/0*","m":[5,8,0],"pv":53,"bv":2666,"e":"Dark Age","f":["ClanJadeFalcon","Mercenaries"],"w":["2x ER PPC","2x ATM 6","1x ER Small Laser","2x ATM 3"],"hs":"16 Clan Double"}]},{"c":"Man O' War","t":80,"tech":"C","v":[{"n":"A","r":"Skirmisher","d":[4,4,3,0],"a":7,"s":4,"o":3,"b":"ENE,OMNI,OVL","m":[5,8,0],"pv":47,"bv":2689,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Large Pulse Laser","1x Medium Pulse Laser","1x ER Medium Laser","1x ER Small Laser","2x ER PPC"],"hs":"16 Clan Double"},{"n":"B","r":"Sniper","d":[3,3,3,0],"a":7,"s":4,"o":0,"b":"CASE,IF1,OMNI","m":[5,8,0],"pv":41,"bv":1843,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x LRM 10","1x SRM 4","1x Gauss Rifle"],"hs":"16 Clan Double"},{"n":"C","r":"Skirmisher","d":[5,5,0,0],"a":7,"s":4,"o":2,"b":"CASE,OMNI","m":[5,8,0],"pv":46,"bv":2417,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Ultra AC/20","6x ER Medium Laser"],"hs":"16 Clan Double"},{"n":"D","r":"Skirmisher","d":[6,6,3,0],"a":7,"s":4,"o":0,"b":"ENE,OMNI","m":[5,8,0],"pv":52,"bv":2499,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","3x Medium Pulse Laser","1x ER Small Laser"],"hs":"20 Clan Double"},{"n":"Prime","r":"Skirmisher","d":[3,3,1,0],"a":7,"s":4,"o":0,"b":"CASE,FLK0*/1/1,OMNI,SRM2/2","m":[5,8,0],"pv":38,"bv":1537,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x SRM 6","2x LB 5-X AC","1x ER Small Laser"],"hs":"16 Clan Double"}]},{"c":"Marauder","t":75,"tech":"IS","v":[{"n":"MAD-1R","r":"Sniper","d":[2,3,3,0],"a":7,"s":6,"o":1,"b":"CASE","m":[4,6,0],"pv":37,"bv":1420,"e":"Star League","f":["Davion","FedSuns","FreeRasalhague","Marik","Mercenaries"],"w":["2x PPC","2x Medium Laser","1x AC/5"],"hs":"16 Single"},{"n":"MAD-2R","r":"Sniper","d":[4,4,3,0],"a":7,"s":6,"o":0,"b":"CASE","m":[4,6,0],"pv":40,"bv":1630,"e":"Star League","f":["Canopus","Davion","FedSuns","FreeRasalhague","Marian","StIvesCompact"],"w":["2x ER PPC","2x Medium Laser","1x AC/5"],"hs":"16 IS Double"},{"n":"MAD-3R","r":"Sniper","d":[2,3,3,0],"a":6,"s":6,"o":1,"b":"","m":[4,6,0],"pv":35,"bv":1363,"e":"Early Succession War","f":["Liao","StIvesCompact"],"w":["2x PPC","2x Medium Laser","1x AC/5"],"hs":"16 Single"},{"n":"C","r":"Sniper","d":[3,3,3,0],"a":6,"s":6,"o":1,"b":"CASE","m":[4,6,0],"pv":36,"bv":1711,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanGhostBear","ClanGoliathScorpion","ClanJadeFalcon","ClanNovacat","ClanWolf","Davion","FedCom","FedSuns","Kurita","StarLeague"],"w":["2x Large Pulse Laser","2x Medium Laser","1x Ultra AC/5"],"hs":"19 Single"},{"n":"MAD-3D","r":"Brawler","d":[3,3,2,0],"a":6,"s":6,"o":1,"b":"ENE","m":[4,6,0],"pv":35,"bv":1470,"e":"Early Succession War","f":["Canopus","Davion","FedSuns","Mercenaries"],"w":["2x PPC","2x Medium Laser","1x Large Laser"],"hs":"20 Single"}]},{"c":"Marauder II","t":100,"tech":"IS","v":[{"n":"MAD-4A","r":"Juggernaut","d":[3,4,2,0],"a":10,"s":8,"o":0,"b":"ENE","m":[3,5,3],"pv":47,"bv":2073,"e":"Late Succession War - LosTech","f":["Liao","Mercenaries","StIvesCompact"],"w":["2x PPC","2x Medium Laser","1x Large Laser"],"hs":"29 Single"},{"n":"MAD-5A","r":"Sniper","d":[3,3,3,0],"a":10,"s":4,"o":1,"b":"FLK1/1/1","m":[3,5,3],"pv":43,"bv":2058,"e":"Late Succession War - Renaissance","f":["Mercenaries","StIvesCompact"],"w":["2x ER PPC","2x Medium Laser","1x LB 10-X AC"],"hs":"29 Single"},{"n":"MAD-5B","r":"Sniper","d":[4,4,4,0],"a":10,"s":8,"o":1,"b":"","m":[3,5,3],"pv":51,"bv":2589,"e":"Clan Invasion","f":["ComStar","Mercenaries"],"w":["2x ER PPC","2x Medium Laser","1x Gauss Rifle"],"hs":"16 IS Double"},{"n":"MAD-5C","r":"Sniper","d":[4,4,3,0],"a":10,"s":4,"o":0,"b":"CASE","m":[3,5,3],"pv":45,"bv":2024,"e":"Clan Invasion","f":["Mercenaries","StIvesCompact"],"w":["2x ER PPC","2x Medium Laser","1x Ultra AC/5"],"hs":"32 Single"},{"n":"(Bounty Hunter)","r":"Sniper","d":[6,7,5,0],"a":10,"s":8,"o":2,"b":"CASE","m":[3,5,3],"pv":61,"bv":3767,"e":"Civil War","f":["ComStar","StIvesCompact"],"w":["2x ER PPC","4x Medium Pulse Laser","1x Gauss Rifle"],"hs":"17 Clan Double"}]},{"c":"Marauder IIC","t":85,"tech":"C","v":[{"n":"9","r":"Sniper","d":[6,6,5,0],"a":7,"s":7,"o":1,"b":"CASE","m":[4,6,0],"pv":50,"bv":2595,"e":"Early Succession War","f":["ClanJadeFalcon","ClanStarAdder","ClanWolf"],"w":["3x ER PPC","2x Streak SRM 4"],"hs":"22 Clan Double"},{"n":"8","r":"Brawler","d":[7,7,4,0],"a":7,"s":7,"o":1,"b":"CASE,IF1","m":[4,6,0],"pv":53,"bv":2554,"e":"Late Succession War - Renaissance","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanSteelViper","ClanWolf"],"w":["4x Medium Pulse Laser","2x ER PPC","1x LRM 10","1x ER Small Laser"],"hs":"21 Clan Double"},{"n":"2","r":"Skirmisher","d":[5,5,1,0],"a":8,"s":7,"o":1,"b":"ENE","m":[4,6,4],"pv":46,"bv":2358,"e":"Civil War","f":["ClanBloodSpirit","ClanDiamondShark","ClanGhostBear","ClanGoliathScorpion","ClanJadeFalcon","ClanSteelViper","StarLeague"],"w":["2x Heavy Large Laser","2x Medium Pulse Laser","1x ER Large Laser"],"hs":"24 Clan Double"},{"n":"3","r":"Brawler","d":[7,6,4,0],"a":7,"s":7,"o":0,"b":"CASE","m":[4,6,0],"pv":49,"bv":2445,"e":"Civil War","f":["ClanJadeFalcon"],"w":["2x ER PPC","1x ATM 12","2x ER Small Laser"],"hs":"22 Clan Double"},{"n":"4","r":"Sniper","d":[6,5,5,0],"a":8,"s":5,"o":0,"b":"CASE,FLK5/5/5","m":[4,6,3],"pv":48,"bv":3447,"e":"Jihad","f":["ClanGhostBear","ClanNovacat"],"w":["2x HAG/40"],"hs":"10 Clan Double"}]},{"c":"Masakari","t":85,"tech":"C","v":[{"n":"A","r":"Sniper","d":[5,5,4,0],"a":9,"s":5,"o":0,"b":"CASE,FLK1/1/1,IF1,OMNI","m":[4,6,0],"pv":49,"bv":2399,"e":"Late Succession War - LosTech","f":["Liao","StIvesCompact"],"w":["2x ER Large Laser","1x Streak SRM 6","1x LB 10-X AC","1x LRM 15"],"hs":"20 Clan Double"},{"n":"B","r":"Brawler","d":[6,7,2,0],"a":9,"s":5,"o":0,"b":"CASE,OMNI,SNARC,SRM2/2","m":[4,6,0],"pv":52,"bv":2320,"e":"Late Succession War - LosTech","f":["Liao","StIvesCompact"],"w":["1x Gauss Rifle","1x ER Small Laser","3x ER Medium Laser","2x SRM 6","1x Narc"],"hs":"20 Clan Double"},{"n":"C","r":"Sniper","d":[6,6,6,0],"a":9,"s":5,"o":0,"b":"ENE,OMNI","m":[4,6,0],"pv":53,"bv":2998,"e":"Late Succession War - LosTech","f":["Liao","StIvesCompact"],"w":["2x ER PPC","2x Large Pulse Laser","1x Flamer"],"hs":"23 Clan Double"},{"n":"Prime","r":"Sniper","d":[5,5,5,0],"a":9,"s":5,"o":3,"b":"CASE,IF0*,OMNI,OVL","m":[4,6,0],"pv":52,"bv":3194,"e":"Late Succession War - LosTech","f":["Liao","StIvesCompact"],"w":["4x ER PPC","1x LRM 10"],"hs":"20 Clan Double"},{"n":"I","r":"Sniper","d":[6,6,6,0],"a":9,"s":5,"o":1,"b":"CASE,IF0*,OMNI","m":[4,6,0],"pv":54,"bv":3026,"e":"Clan Invasion","f":["Liao","StIvesCompact"],"w":["2x ER PPC","2x ER Large Laser","1x SRM 6","1x LRM 5"],"hs":"24 Clan Double"}]},{"c":"Mauler","t":90,"tech":"IS","v":[{"n":"MAL-1PT5","r":"Sniper","d":[2,3,3,0],"a":7,"s":7,"o":1,"b":"IF2,LRM1/1/2","m":[3,5,0],"pv":40,"bv":1400,"e":"Late Succession War - Renaissance","f":["ComStar","Mercenaries"],"w":["2x Medium Laser","2x LRM 15","4x AC/2"],"hs":"12 Single"},{"n":"MAL-1PT6","r":"Sniper","d":[2,2,3,0],"a":7,"s":7,"o":3,"b":"IF2","m":[2,3,0],"pv":47,"bv":1270,"e":"Late Succession War - Renaissance","f":["ComStar","Mercenaries"],"w":["2x Large Laser","2x LRM 15","4x AC/2","1x Small Laser"],"hs":"12 Single"},{"n":"MAL-1X-AFFC","r":"Juggernaut","d":[3,3,1,0],"a":5,"s":7,"o":2,"b":"CASE,SRM1/1","m":[3,5,0],"pv":33,"bv":1286,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Mercenaries"],"w":["2x Large Laser","4x SRM 4","4x AC/2"],"hs":"14 Single"},{"n":"MAL-1R","r":"Sniper","d":[2,3,3,0],"a":7,"s":4,"o":2,"b":"CASE,IF1,LRM1/1/1,OVL","m":[3,5,0],"pv":37,"bv":1460,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["2x ER Large Laser","2x LRM 15","4x AC/2"],"hs":"11 IS Double"},{"n":"MAL-1Y","r":"Sniper","d":[3,4,3,0],"a":7,"s":4,"o":1,"b":"CASE,IF2,LRM1/2/2","m":[3,5,0],"pv":40,"bv":1448,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["2x Large Laser","2x LRM 15","4x AC/2"],"hs":"11 IS Double"}]},{"c":"Mercury","t":20,"tech":"IS","v":[{"n":"MCY-99","r":"Scout","d":[2,1,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[8,12,0],"pv":22,"bv":586,"e":"Star League","f":["ClanDiamondShark","ClanHellsHorses"],"w":["2x Medium Laser","2x Small Laser"],"hs":"10 Single"},{"n":"MCY-98","r":"Scout","d":[2,1,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[8,12,0],"pv":19,"bv":553,"e":"Early Succession War","f":["Mercenaries"],"w":["2x Medium Laser","2x Small Laser"],"hs":"10 Single"},{"n":"MCY-97","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"ENE,PRB,RCN","m":[8,12,0],"pv":24,"bv":466,"e":"Late Succession War - Renaissance","f":["Marik","Mercenaries"],"w":["1x Medium Laser","1x Small Laser"],"hs":"10 Single"},{"n":"MCY-102","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"C3I,ENE,MHQ2","m":[8,12,0],"pv":24,"bv":510,"e":"Civil War","f":["Mercenaries"],"w":["1x ER Medium Laser","1x ER Small Laser"],"hs":"10 Single"},{"n":"MCY-104","r":"Striker","d":[2,2,0,0],"a":2,"s":1,"o":0,"b":"C3I,ENE,MHQ2,TAG","m":[8,12,0],"pv":29,"bv":683,"e":"Jihad","f":["Mercenaries"],"w":["2x ER Medium Laser","1x TAG","1x ER Small Laser"],"hs":"10 Single"}]},{"c":"Mercury II","t":40,"tech":"IS","v":[{"n":"MCY-100","r":"Striker","d":[3,2,1,0],"a":4,"s":2,"o":0,"b":"ECM,ENE,PRB,RCN","m":[7,11,7],"pv":38,"bv":1376,"e":"Early Succession War","f":["ClanCoyote","ClanWolverine","Mercenaries"],"w":["1x ER Large Laser","2x Small Laser","2x Medium Laser"],"hs":"10 IS Double"}]},{"c":"Mongoose","t":25,"tech":"IS","v":[{"n":"MON-66","r":"Scout","d":[2,2,0,0],"a":3,"s":2,"o":0,"b":"ENE,PRB,RCN","m":[8,12,0],"pv":30,"bv":758,"e":"Star League","f":["Davion","FedSuns","FreeRasalhague","Kurita","Marik","Outworlds","StIvesCompact"],"w":["3x Medium Laser","1x Small Laser"],"hs":"10 Single"},{"n":"MON-66b","r":"Striker","d":[3,2,1,0],"a":3,"s":1,"o":0,"b":"ENE,PRB,RCN","m":[8,12,0],"pv":30,"bv":934,"e":"Star League","f":["ClanWolf","Davion","FedSuns","Kurita"],"w":["2x Medium Laser","1x ER Large Laser","1x Small Laser"],"hs":"10 IS Double"},{"n":"MON-66GX","r":"Scout","d":[2,2,0,0],"a":3,"s":1,"o":1,"b":"STL","m":[8,12,0],"pv":28,"bv":887,"e":"Star League","f":["ComStar","Mercenaries"],"w":["4x Medium Laser","1x SRM 6"],"hs":"10 IS Double"},{"n":"MON-69","r":"Striker","d":[2,2,0,0],"a":3,"s":2,"o":0,"b":"","m":[8,12,0],"pv":27,"bv":737,"e":"Early Succession War","f":["Kurita","Mercenaries"],"w":["3x Medium Laser","1x SRM 2","1x Small Laser"],"hs":"10 Single"},{"n":"MON-70","r":"Striker","d":[2,2,0,0],"a":3,"s":2,"o":0,"b":"ENE","m":[8,12,0],"pv":27,"bv":750,"e":"Early Succession War","f":["Kurita","Mercenaries"],"w":["3x Medium Laser","2x Flamer"],"hs":"10 Single"}]},{"c":"Mongoose II","t":40,"tech":"IS","v":[{"n":"MON-266","r":"Scout","d":[1,1,1,0],"a":4,"s":2,"o":0,"b":"C3I,ECM,ENE,MHQ2,PRB,RCN","m":[8,12,0],"pv":39,"bv":1085,"e":"Jihad","f":["FedCom","Mercenaries"],"w":["1x ER Large Laser"],"hs":"10 IS Double"},{"n":"MON-267","r":"Scout","d":[1,1,1,0],"a":3,"s":2,"o":0,"b":"C3S,ECM,ENE,MHQ1,PRB,RCN,STL","m":[8,12,0],"pv":36,"bv":1237,"e":"Jihad","f":["FedCom","Liao","StIvesCompact"],"w":["1x ER Large Laser"],"hs":"10 IS Double"},{"n":"MON-268","r":"Striker","d":[2,2,0,0],"a":4,"s":2,"o":0,"b":"C3M,ENE,MHQ5,PRB,RCN,TAG","m":[8,12,0],"pv":46,"bv":1215,"e":"Jihad","f":["FedCom","Liao","StIvesCompact"],"w":["3x ER Medium Laser","1x C3 Computer (Master)"],"hs":"10 IS Double"}]},{"c":"Mongrel","t":50,"tech":"IS","v":[{"n":"MGL-T1","r":"Striker","d":[3,3,1,0],"a":6,"s":3,"o":0,"b":"CASE,MEL,RCA,SAW","m":[7,11,0],"pv":48,"bv":1860,"e":"Early Republic","f":["ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x AC/5","3x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"MGL-T2","r":"Striker","d":[3,3,0,0],"a":6,"s":3,"o":0,"b":"CASE,ECM,MEL,RCA,SAW","m":[7,11,0],"pv":49,"bv":1949,"e":"Late Republic","f":["ClanHellsHorses","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x ProtoMech AC/8","3x ER Medium Laser"],"hs":"10 Clan Double"}]},{"c":"Night Gyr","t":75,"tech":"C","v":[{"n":"A","r":"Skirmisher","d":[6,6,2,0],"a":7,"s":4,"o":2,"b":"CASE,OMNI","m":[4,6,4],"pv":45,"bv":2680,"e":"Clan Invasion","f":["ClanGoliathScorpion","ClanJadeFalcon","ClanSmokeJaguar","StIvesCompact"],"w":["1x Large Pulse Laser","3x Medium Pulse Laser","1x Ultra AC/20","2x Streak SRM 6"],"hs":"16 Clan Double"},{"n":"B","r":"Sniper","d":[3,4,4,0],"a":7,"s":4,"o":0,"b":"CASE,FLK0*/0*/0*,OMNI","m":[4,6,4],"pv":38,"bv":2140,"e":"Clan Invasion","f":["ClanGoliathScorpion","ClanJadeFalcon","ClanSmokeJaguar","StIvesCompact"],"w":["2x Gauss Rifle","2x LB 2-X AC"],"hs":"12 Clan Double"},{"n":"C","r":"Skirmisher","d":[5,5,4,0],"a":7,"s":4,"o":0,"b":"CASE,OMNI","m":[4,6,4],"pv":42,"bv":2468,"e":"Clan Invasion","f":["ClanGoliathScorpion","ClanJadeFalcon","ClanSmokeJaguar","StIvesCompact"],"w":["3x Ultra AC/2","2x ER Large Laser","2x ER Medium Laser"],"hs":"18 Clan Double"},{"n":"D","r":"Missile Boat","d":[5,5,4,0],"a":7,"s":4,"o":2,"b":"CASE,IF2,OMNI,OVL","m":[4,6,4],"pv":46,"bv":2889,"e":"Clan Invasion","f":["ClanGoliathScorpion","ClanJadeFalcon","ClanSmokeJaguar","StIvesCompact"],"w":["4x LRM 20","1x Large Pulse Laser","1x Medium Pulse Laser"],"hs":"12 Clan Double"},{"n":"Prime","r":"Skirmisher","d":[6,6,5,0],"a":7,"s":4,"o":1,"b":"CASE,OMNI","m":[4,6,4],"pv":47,"bv":2830,"e":"Clan Invasion","f":["ClanGoliathScorpion","ClanJadeFalcon","ClanSmokeJaguar","StIvesCompact"],"w":["2x ER PPC","1x Ultra AC/10","3x Medium Pulse Laser"],"hs":"20 Clan Double"}]},{"c":"Nightsky","t":50,"tech":"IS","v":[{"n":"NGS-4S","r":"Striker","d":[3,3,0,0],"a":5,"s":2,"o":0,"b":"ENE,MEL","m":[6,9,6],"pv":30,"bv":1159,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","Marik","StIvesCompact"],"w":["1x Large Pulse Laser","2x Medium Pulse Laser","1x Small Pulse Laser"],"hs":"11 IS Double"},{"n":"NGS-4T","r":"Striker","d":[3,2,1,0],"a":5,"s":2,"o":1,"b":"AMS,MEL","m":[6,9,6],"pv":30,"bv":1287,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Mercenaries","StIvesCompact"],"w":["1x ER Large Laser","2x Medium Pulse Laser","1x Anti-Missile System","1x Small Laser","1x Small Pulse Laser"],"hs":"11 IS Double"},{"n":"NGS-5S","r":"Striker","d":[3,3,0,0],"a":5,"s":2,"o":0,"b":"ENE,MEL","m":[6,9,0],"pv":30,"bv":1045,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","Mercenaries","StIvesCompact"],"w":["1x Large Pulse Laser","2x Medium Pulse Laser","1x Small Pulse Laser"],"hs":"14 IS Double"},{"n":"NGS-5T","r":"Striker","d":[3,2,1,0],"a":5,"s":2,"o":1,"b":"ENE,MEL","m":[6,9,6],"pv":29,"bv":1356,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Marik","StIvesCompact"],"w":["1x ER PPC","2x Medium Pulse Laser","1x Small Pulse Laser"],"hs":"11 IS Double"},{"n":"NGS-6S","r":"Striker","d":[3,3,0,0],"a":5,"s":3,"o":1,"b":"ENE,MEL","m":[6,9,6],"pv":32,"bv":1474,"e":"Civil War","f":["FedCom","StIvesCompact"],"w":["7x ER Medium Laser"],"hs":"11 IS Double"}]},{"c":"Nightstar","t":95,"tech":"IS","v":[{"n":"NSR-9J","r":"Juggernaut","d":[6,6,4,0],"a":10,"s":4,"o":0,"b":"","m":[3,5,0],"pv":51,"bv":2399,"e":"Star League","f":["ClanCoyote","Davion","FedCom","FedSuns","Liao","StIvesCompact","WordOfBlake"],"w":["2x Gauss Rifle","2x Medium Pulse Laser","1x ER PPC","1x Small Laser"],"hs":"14 IS Double"},{"n":"NSR-9FC","r":"Juggernaut","d":[4,4,3,0],"a":10,"s":4,"o":0,"b":"CASE,FLK1/1/1","m":[4,6,0],"pv":45,"bv":1929,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","StIvesCompact"],"w":["2x LB 10-X AC","3x Medium Laser","1x ER PPC"],"hs":"13 IS Double"},{"n":"NSR-9J (Brubaker)","r":"Sniper","d":[6,6,6,0],"a":10,"s":4,"o":1,"b":"OVL","m":[3,5,0],"pv":55,"bv":2838,"e":"Clan Invasion","f":["ComStar","Mercenaries"],"w":["2x Gauss Rifle","3x Large Pulse Laser","1x ER Small Laser"],"hs":"14 IS Double"},{"n":"NSR-9J (Holt)","r":"Sniper","d":[6,7,6,0],"a":10,"s":4,"o":0,"b":"AECM,TSM","m":[3,5,3],"pv":60,"bv":3433,"e":"Civil War","f":["ComStar","StIvesCompact"],"w":["2x Gauss Rifle","1x Large Pulse Laser","1x ER PPC","1x ER Small Laser"],"hs":"14 IS Double"},{"n":"NSR-9SS","r":"Juggernaut","d":[5,5,0,0],"a":10,"s":4,"o":1,"b":"CASE,FLK1/1/-","m":[3,5,3],"pv":46,"bv":2145,"e":"Civil War","f":["Davion","FedCom","FedSuns","Liao","StIvesCompact"],"w":["3x Medium Pulse Laser","1x Ultra AC/20","1x LB 20-X AC","1x Small Laser"],"hs":"14 IS Double"}]},{"c":"Nobori-nin","t":50,"tech":"C","v":[{"n":"A","r":"Sniper","d":[3,3,3,0],"a":6,"s":3,"o":0,"b":"CASE,FLK0*/0*/0*,IF1,OMNI","m":[5,8,5],"pv":37,"bv":2034,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanFireMandrill","ClanNovacat","Kurita","Marik"],"w":["2x Large Pulse Laser","1x LRM 10","1x LB 2-X AC"],"hs":"12 Clan Double"},{"n":"B","r":"Skirmisher","d":[4,3,3,0],"a":6,"s":3,"o":1,"b":"CASE,FLK1/1/1,OMNI","m":[5,8,5],"pv":38,"bv":2156,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanFireMandrill","ClanNovacat","Kurita","Marik"],"w":["1x LB 10-X AC","1x ER PPC","2x Medium Pulse Laser","2x Machine Gun"],"hs":"10 Clan Double"},{"n":"C","r":"Missile Boat","d":[4,4,3,0],"a":6,"s":3,"o":1,"b":"CASE,IF2,LRM1/1/1,OMNI","m":[5,8,5],"pv":43,"bv":2199,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanFireMandrill","ClanNovacat","Kurita","Marik"],"w":["1x Ultra AC/5","1x Streak SRM 4","1x LRM 15","1x ER Medium Laser","1x ER Small Laser","1x LRM 20","1x Flamer"],"hs":"10 Clan Double"},{"n":"Prime","r":"Skirmisher","d":[3,3,2,0],"a":6,"s":3,"o":3,"b":"AMS,CASE,IF1,OMNI,PRB,RCN,TAG","m":[5,8,5],"pv":42,"bv":2108,"e":"Late Succession War - Renaissance","f":["ClanDiamondShark","ClanFireMandrill","ClanNovacat","Kurita","Marik"],"w":["1x Streak SRM 6","4x ER Medium Laser","1x Ultra AC/2","1x Anti-Missile System","1x Flamer","1x TAG","1x LRM 10"],"hs":"10 Clan Double"},{"n":"D","r":"Skirmisher","d":[5,5,2,0],"a":6,"s":3,"o":0,"b":"CASE,OMNI","m":[5,8,5],"pv":43,"bv":2007,"e":"Clan Invasion","f":["ClanDiamondShark","ClanFireMandrill","ClanNovacat","Kurita","Marik"],"w":["1x Ultra AC/10","1x ATM 6","2x Medium Pulse Laser","1x Small Pulse Laser"],"hs":"10 Clan Double"}]},{"c":"Nova Cat","t":70,"tech":"C","v":[{"n":"A","r":"Sniper","d":[5,5,5,0],"a":7,"s":4,"o":0,"b":"ENE,OMNI","m":[4,6,4],"pv":43,"bv":2629,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanIceHellion","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","Kurita","StarLeague"],"w":["4x ER Large Laser"],"hs":"25 Clan Double"},{"n":"B","r":"Missile Boat","d":[6,6,6,0],"a":7,"s":4,"o":1,"b":"CASE,IF5,LRM5/5/5,OMNI","m":[4,6,0],"pv":53,"bv":2492,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanIceHellion","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","Kurita","StarLeague"],"w":["6x LRM 15","2x ER Medium Laser"],"hs":"16 Clan Double"},{"n":"C","r":"Sniper","d":[4,5,5,0],"a":7,"s":4,"o":0,"b":"CASE,FLK0*/0*/0*,OMNI","m":[4,6,0],"pv":42,"bv":1944,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanIceHellion","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","Kurita","StarLeague"],"w":["2x Large Pulse Laser","2x Ultra AC/5","1x LB 5-X AC"],"hs":"12 Clan Double"},{"n":"D","r":"Brawler","d":[5,5,1,0],"a":7,"s":4,"o":1,"b":"CASE,FLK1/1/1,OMNI","m":[4,6,0],"pv":40,"bv":2084,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanIceHellion","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","Kurita","StarLeague"],"w":["1x LB 10-X AC","3x Heavy Large Laser"],"hs":"20 Clan Double"},{"n":"Prime","r":"Sniper","d":[5,5,5,0],"a":7,"s":4,"o":1,"b":"ENE,OMNI,OVL","m":[4,6,0],"pv":44,"bv":2530,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanIceHellion","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","Kurita","StarLeague"],"w":["3x ER Large Laser","2x ER PPC"],"hs":"25 Clan Double"}]},{"c":"Orion","t":75,"tech":"IS","v":[{"n":"ON1-C","r":"Brawler","d":[2,2,1,0],"a":5,"s":6,"o":0,"b":"","m":[4,6,0],"pv":27,"bv":973,"e":"Age of War","f":["Mercenaries"],"w":["2x Medium Laser","1x AC/5"],"hs":"10 Single"},{"n":"ON1-H","r":"Brawler","d":[3,3,1,0],"a":8,"s":6,"o":1,"b":"IF1","m":[3,5,0],"pv":38,"bv":1307,"e":"Age of War","f":["Mercenaries"],"w":["1x SRM 4","2x Medium Laser","2x LRM 5","1x Primitive Prototype Autocannon/10"],"hs":"10 Single"},{"n":"ON1-K","r":"Brawler","d":[3,3,1,0],"a":8,"s":6,"o":1,"b":"IF1","m":[4,6,0],"pv":39,"bv":1429,"e":"Age of War","f":["Canopus","ClanWolf","Liao","Marik","StIvesCompact"],"w":["2x Medium Laser","1x LRM 15","1x SRM 4","1x AC/10"],"hs":"10 Single"},{"n":"ON1-K (Kerensky)","r":"Brawler","d":[4,4,2,0],"a":8,"s":6,"o":0,"b":"CASE","m":[4,6,0],"pv":41,"bv":1821,"e":"Star League","f":["ComStar","Mercenaries"],"w":["2x Medium Laser","1x Snub-Nose PPC","1x SRM 4","1x Gauss Rifle"],"hs":"10 IS Double"},{"n":"ON1-V","r":"Brawler","d":[3,3,1,0],"a":6,"s":6,"o":2,"b":"IF1","m":[4,6,0],"pv":35,"bv":1298,"e":"Early Succession War","f":["Canopus","ClanWolf","Mercenaries","Outworlds","StIvesCompact"],"w":["2x SRM 4","2x Medium Laser","1x LRM 15","1x AC/10"],"hs":"10 Single"}]},{"c":"Orion IIC","t":75,"tech":"C","v":[{"n":"'Burton'","r":"Sniper","d":[5,4,5,0],"a":8,"s":4,"o":2,"b":"AMS,LPRB,RCN,FLK1/1/1,IF0*,CASE","m":[4,6,4],"pv":49,"bv":2746,"e":"Late Republic","f":["Mercenaries"],"w":["1x Streak LRM 15","2x ER Large Laser","1x ATM 3","1x HAG/20","1x Laser AMS"],"hs":"15 Clan Double"}]},{"c":"Osiris","t":30,"tech":"IS","v":[{"n":"OSR-3D","r":"Striker","d":[3,3,0,0],"a":3,"s":1,"o":1,"b":"JMPW2","m":[8,12,4],"pv":32,"bv":1138,"e":"Civil War","f":["Davion","FedCom","FedSuns","StIvesCompact"],"w":["1x SRM 6","5x ER Medium Laser","1x Machine Gun"],"hs":"10 IS Double"},{"n":"OSR-4D","r":"Striker","d":[2,2,0,0],"a":3,"s":1,"o":2,"b":"ENE","m":[8,12,8],"pv":27,"bv":1230,"e":"Civil War","f":["Davion","FedCom","FedSuns","StIvesCompact"],"w":["5x ER Medium Laser","1x Medium Pulse Laser"],"hs":"10 IS Double"},{"n":"OSR-5D","r":"Striker","d":[2,2,2,0],"a":3,"s":1,"o":0,"b":"ENE","m":[7,11,7],"pv":27,"bv":1226,"e":"Early Republic","f":["Davion","FedSuns"],"w":["1x Heavy PPC"],"hs":"10 IS Double"}]},{"c":"Ostroc","t":60,"tech":"IS","v":[{"n":"OSR-2C","r":"Skirmisher","d":[3,3,0,0],"a":5,"s":5,"o":1,"b":"","m":[5,8,0],"pv":34,"bv":1228,"e":"Age of War","f":["Kurita","Liao","Mercenaries","StIvesCompact"],"w":["2x Large Laser","2x Medium Laser","1x SRM 4"],"hs":"15 Single"},{"n":"OSR-2Cb","r":"Skirmisher","d":[3,3,2,0],"a":5,"s":5,"o":1,"b":"","m":[5,8,0],"pv":36,"bv":1478,"e":"Star League","f":["Liao","StIvesCompact"],"w":["2x ER Large Laser","2x Medium Laser","2x Streak SRM 2"],"hs":"14 IS Double"},{"n":"OSR-2M","r":"Skirmisher","d":[2,2,0,0],"a":5,"s":5,"o":0,"b":"ENE","m":[5,8,5],"pv":29,"bv":1239,"e":"Early Succession War","f":["Marik","Mercenaries"],"w":["2x Large Laser"],"hs":"15 Single"},{"n":"OSR-3C","r":"Skirmisher","d":[2,2,0,0],"a":5,"s":5,"o":1,"b":"ENE","m":[5,8,0],"pv":30,"bv":1288,"e":"Early Succession War","f":["Liao","StIvesCompact"],"w":["3x Large Laser"],"hs":"15 Single"},{"n":"OSR-2L","r":"Skirmisher","d":[2,2,0,0],"a":5,"s":5,"o":1,"b":"IF0*","m":[5,8,0],"pv":31,"bv":1233,"e":"Early Succession War","f":["Liao","Mercenaries","StIvesCompact"],"w":["2x Large Laser","2x Medium Laser","1x LRM 5"],"hs":"15 Single"}]},{"c":"Ostscout","t":35,"tech":"IS","v":[{"n":"OTT-7J","r":"Scout","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[8,12,8],"pv":21,"bv":596,"e":"Star League","f":["Davion","FedSuns","FreeRasalhague","Kurita","Liao","StIvesCompact"],"w":["1x Medium Laser"],"hs":"10 Single"},{"n":"OTT-7Jb","r":"Scout","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"ENE,PRB,RCN","m":[8,12,8],"pv":24,"bv":610,"e":"Star League","f":["ClanGhostBear","Davion","FedCom","FedSuns","FreeRasalhague","Kurita","Liao","LyranAlliance","Marik","Mercenaries","StIvesCompact","Steiner"],"w":["1x Medium Laser"],"hs":"10 Single"},{"n":"OTT-9CS","r":"Scout","d":[1,1,0,0],"a":3,"s":2,"o":1,"b":"C3I,ECM,ENE,MHQ2,PRB,RCN,TAG","m":[8,12,8],"pv":32,"bv":930,"e":"Civil War","f":["Mercenaries"],"w":["2x ER Medium Laser","1x ER Small Laser","1x TAG"],"hs":"10 Single"},{"n":"OTT-9S","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"ECM,ENE,PRB,RCN,TAG","m":[8,12,8],"pv":24,"bv":855,"e":"Civil War","f":["Davion","FedCom","FedSuns","Kurita","Liao","Marik","StIvesCompact"],"w":["2x ER Medium Laser","1x TAG"],"hs":"10 Single"}]},{"c":"Ostsol","t":60,"tech":"IS","v":[{"n":"OTL-4D","r":"Skirmisher","d":[3,3,0,0],"a":5,"s":5,"o":0,"b":"ENE,REAR1/1/-","m":[5,8,0],"pv":33,"bv":1277,"e":"Star League","f":["Davion","FedSuns","Liao","Marik","Mercenaries","StIvesCompact"],"w":["2x Large Laser","4x Medium Laser"],"hs":"16 Single"},{"n":"OTL-4F","r":"Skirmisher","d":[2,2,2,0],"a":5,"s":5,"o":0,"b":"ENE","m":[5,8,0],"pv":31,"bv":1264,"e":"Early Succession War","f":["Davion","FedSuns"],"w":["2x PPC"],"hs":"16 Single"},{"n":"OTL-4D (Ragnar)","r":"Skirmisher","d":[3,3,0,0],"a":5,"s":5,"o":1,"b":"ENE","m":[5,8,0],"pv":34,"bv":1308,"e":"Clan Invasion","f":["ComStar","LyranAlliance","Mercenaries","Steiner"],"w":["2x Large Laser","4x Medium Laser"],"hs":"16 Single"},{"n":"OTL-5M","r":"Skirmisher","d":[4,4,0,0],"a":5,"s":3,"o":0,"b":"AMS,REAR1/1/-","m":[5,8,0],"pv":35,"bv":1245,"e":"Clan Invasion","f":["Liao","Marik","StIvesCompact"],"w":["2x Large Pulse Laser","4x Medium Pulse Laser","1x Anti-Missile System"],"hs":"16 IS Double"},{"n":"OTL-6D","r":"Skirmisher","d":[4,3,2,0],"a":7,"s":3,"o":2,"b":"ENE,TSM","m":[5,8,0],"pv":41,"bv":1880,"e":"Civil War","f":["Davion","FedSuns","Kurita","StIvesCompact"],"w":["2x ER Large Laser","2x ER Medium Laser","2x Medium Pulse Laser","2x Small Pulse Laser"],"hs":"14 IS Double"}]},{"c":"Panther","t":35,"tech":"IS","v":[{"n":"PNT-8Z","r":"Brawler","d":[2,2,0,0],"a":4,"s":3,"o":0,"b":"","m":[4,6,4],"pv":20,"bv":741,"e":"Star League","f":["Kurita","Mercenaries"],"w":["1x Large Laser","1x SRM 4"],"hs":"14 Single"},{"n":"PNT-9R","r":"Brawler","d":[2,2,1,0],"a":3,"s":3,"o":0,"b":"","m":[4,6,4],"pv":19,"bv":769,"e":"Star League","f":["ClanSmokeJaguar","ClanWolf","Davion","FedCom","FedSuns","Kurita","Liao","LyranAlliance","Marian","StIvesCompact","Steiner"],"w":["1x PPC","1x SRM 4"],"hs":"13 Single"},{"n":"PNT-9ALAG","r":"Striker","d":[2,2,1,0],"a":3,"s":3,"o":0,"b":"","m":[5,8,0],"pv":22,"bv":804,"e":"Late Succession War - LosTech","f":["Kurita","Mercenaries"],"w":["1x PPC","1x SRM 4"],"hs":"13 Single"},{"n":"PNT-10K","r":"Brawler","d":[2,2,1,0],"a":3,"s":3,"o":0,"b":"CASE","m":[4,6,4],"pv":19,"bv":838,"e":"Clan Invasion","f":["ClanNovacat","Kurita","Liao","LyranAlliance","Marian","StIvesCompact","Steiner"],"w":["1x ER PPC","1x SRM 4"],"hs":"13 Single"},{"n":"PNT-C","r":"Brawler","d":[2,2,1,0],"a":3,"s":3,"o":0,"b":"C3S,CASE,MHQ1","m":[4,6,4],"pv":21,"bv":833,"e":"Clan Invasion","f":["Kurita","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["1x ER PPC","1x SRM 4"],"hs":"13 Single"}]},{"c":"Phoenix Hawk","t":45,"tech":"IS","v":[{"n":"PXH-1","r":"Skirmisher","d":[2,2,0,0],"a":4,"s":4,"o":0,"b":"","m":[6,9,6],"pv":26,"bv":1041,"e":"Age of War","f":["Canopus","ClanGhostBear","ClanIceHellion","ClanJadeFalcon","Davion","FedSuns","Kurita","Liao","Marik","StIvesCompact"],"w":["2x Medium Laser","2x Machine Gun","1x Large Laser"],"hs":"10 Single"},{"n":"PXH-1D","r":"Skirmisher","d":[2,2,0,0],"a":4,"s":4,"o":0,"b":"ENE","m":[6,9,6],"pv":26,"bv":1083,"e":"Star League","f":["Davion","FedSuns","Liao","Marian","Mercenaries","StIvesCompact"],"w":["2x Medium Laser","1x Large Laser"],"hs":"12 Single"},{"n":"PXH-2","r":"Striker","d":[2,2,0,0],"a":5,"s":4,"o":0,"b":"ECM,ENE","m":[6,9,6],"pv":30,"bv":1145,"e":"Star League","f":["FreeRasalhague","Marik","Mercenaries","Outworlds"],"w":["2x Medium Laser","1x Large Laser"],"hs":"10 Single"},{"n":"PXH-1K","r":"Skirmisher","d":[3,2,0,0],"a":5,"s":4,"o":0,"b":"ENE","m":[6,9,0],"pv":29,"bv":1073,"e":"Star League","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x Medium Laser","1x Large Laser","1x Small Laser"],"hs":"13 Single"},{"n":"PXH-1b 'Special'","r":"Skirmisher","d":[2,2,2,0],"a":4,"s":2,"o":1,"b":"CASE,ECM","m":[6,9,6],"pv":28,"bv":1512,"e":"Star League","f":["Marik"],"w":["2x Medium Laser","2x Machine Gun","1x ER PPC","1x ER Large Laser"],"hs":"10 IS Double"}]},{"c":"Phoenix Hawk IIC","t":80,"tech":"C","v":[{"n":"2","r":"Missile Boat","d":[4,4,4,0],"a":6,"s":4,"o":1,"b":"CASE,IF4,LRM4/4/4,OVL","m":[5,8,5],"pv":48,"bv":2892,"e":"Early Succession War","f":["ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanJadeFalcon","ClanNovacat","ClanStarAdder","ClanSteelViper","Davion","FedSuns","Kurita","StIvesCompact"],"w":["4x LRM 20"],"hs":"10 Clan Double"},{"n":"9","r":"Sniper","d":[5,4,4,0],"a":7,"s":4,"o":0,"b":"CASE,IF2,LRM2/2/2","m":[5,8,5],"pv":48,"bv":2469,"e":"Early Succession War","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanStarAdder"],"w":["2x LRM 20","1x Ultra AC/10","2x Machine Gun"],"hs":"10 Clan Double"},{"n":"3","r":"Skirmisher","d":[5,5,0,0],"a":7,"s":4,"o":0,"b":"ENE","m":[5,8,5],"pv":45,"bv":2448,"e":"Civil War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanIceHellion","ClanStarAdder","ClanSteelViper","Davion","FedSuns","Kurita","Marik","StIvesCompact"],"w":["2x Heavy Large Laser","2x Small Pulse Laser","1x Medium Pulse Laser"],"hs":"22 Clan Double"},{"n":"4","r":"Skirmisher","d":[7,5,3,0],"a":7,"s":4,"o":1,"b":"CASE","m":[5,8,5],"pv":51,"bv":2483,"e":"Civil War","f":["ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanStarAdder","ClanSteelViper","Davion","FedSuns","Kurita","StIvesCompact"],"w":["4x ATM 9"],"hs":"10 Clan Double"},{"n":"5","r":"Sniper","d":[4,4,3,0],"a":7,"s":4,"o":0,"b":"CASE,FLK3/2/2","m":[5,8,5],"pv":44,"bv":2350,"e":"Jihad","f":["ClanBloodSpirit"],"w":["4x AP Gauss Rifle","2x HAG/20"],"hs":"10 Clan Double"}]},{"c":"Phoenix Hawk L 'Fenikkusu Taka'","t":35,"tech":"IS","v":[{"n":"PXH-11K","r":"Scout","d":[2,1,0,0],"a":3,"s":2,"o":0,"b":"CASE,IF0*,TSEMP1","m":[6,9,6],"pv":23,"bv":1563,"e":"Late Republic","f":["ClanJadeFalcon","ClanNovacat","Kurita","Marik","StIvesCompact"],"w":["1x MML 3","3x Heavy Machine Gun","1x TSEMP Cannon","1x ER Medium Laser"],"hs":"10 IS Double"},{"n":"PXH-11K2","r":"Striker","d":[3,2,0,0],"a":3,"s":2,"o":0,"b":"CASEII,IF0*","m":[6,9,6],"pv":22,"bv":1233,"e":"Late Republic","f":["ClanJadeFalcon","ClanNovacat","Kurita","Marik","StIvesCompact"],"w":["1x MML 3","1x Snub-Nose PPC","2x ER Medium Laser"],"hs":"10 IS Double"}]},{"c":"Phoenix Hawk LAM","t":50,"tech":"IS","v":[{"n":"PHX-HK2","r":"Striker","d":[2,2,0,0],"a":4,"s":4,"o":0,"b":"FUEL4,LAM(30\"g/5a)","m":[5,8,5],"pv":29,"bv":1555,"e":"Star League","f":["Mercenaries","StIvesCompact"],"w":["2x Medium Laser","2x Machine Gun","1x Large Laser"],"hs":"12 Single"}]},{"c":"Piranha","t":20,"tech":"C","v":[{"n":"2","r":"Striker","d":[4,2,0,0],"a":2,"s":1,"o":0,"b":"ENE","m":[9,14,0],"pv":24,"bv":853,"e":"Civil War","f":["ClanDiamondShark","ClanHellsHorses","ClanIceHellion"],"w":["2x Heavy Medium Laser","12x ER Micro Laser","1x Heavy Small Laser"],"hs":"11 Clan Double"},{"n":"3","r":"Striker","d":[5,2,0,0],"a":2,"s":1,"o":0,"b":"ENE,LPRB,RCN","m":[9,14,0],"pv":28,"bv":1142,"e":"Jihad","f":["ClanDiamondShark","ClanIceHellion"],"w":["2x ER Medium Laser","2x Micro Pulse Laser","8x ER Micro Laser"],"hs":"10 Clan Double"},{"n":"4","r":"Striker","d":[3,2,0,0],"a":2,"s":1,"o":0,"b":"CASE","m":[9,14,0],"pv":23,"bv":1063,"e":"Jihad","f":["ClanDiamondShark","StIvesCompact"],"w":["2x ER Medium Laser","4x Machine Gun","1x Machine Gun Array","4x Light Machine Gun","1x Light Machine Gun Array"],"hs":"10 Single"},{"n":"5","r":"Striker","d":[5,3,0,0],"a":2,"s":1,"o":0,"b":"CASE","m":[9,14,0],"pv":33,"bv":1132,"e":"Dark Age","f":["ClanWolf","Marik","StIvesCompact"],"w":["2x Improved Heavy Medium Laser","12x Machine Gun","1x ER Small Laser"],"hs":"10 Clan Double"}]},{"c":"Puma","t":35,"tech":"C","v":[{"n":"B","r":"Sniper","d":[3,3,2,0],"a":4,"s":2,"o":0,"b":"CASE,OMNI,FLK0*/0*/0*","m":[6,9,0],"pv":28,"bv":1422,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Liao","StIvesCompact","StarLeague"],"w":["1x LB 5-X AC","1x Large Pulse Laser","2x ER Medium Laser","1x Flamer"],"hs":"10 Clan Double"},{"n":"D","r":"Sniper","d":[3,3,2,0],"a":4,"s":2,"o":0,"b":"CASE,OMNI","m":[6,9,0],"pv":28,"bv":1255,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Liao","StIvesCompact","StarLeague"],"w":["1x ER Large Laser","1x Ultra AC/5","2x Streak SRM 2","1x Flamer"],"hs":"10 Clan Double"},{"n":"Prime","r":"Sniper","d":[3,3,3,0],"a":4,"s":2,"o":1,"b":"ENE,OMNI,OVL","m":[6,9,0],"pv":30,"bv":2083,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Liao","StIvesCompact","StarLeague"],"w":["2x ER PPC","1x Flamer"],"hs":"11 Clan Double"},{"n":"A","r":"Missile Boat","d":[4,4,3,0],"a":4,"s":2,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI","m":[6,9,0],"pv":35,"bv":1437,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Liao","StIvesCompact","StarLeague"],"w":["2x LRM 20","2x Small Pulse Laser","1x Flamer"],"hs":"10 Clan Double"},{"n":"C","r":"Missile Boat","d":[3,3,2,0],"a":4,"s":2,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI,SNARC","m":[6,9,0],"pv":31,"bv":1372,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Liao","StIvesCompact","StarLeague"],"w":["2x LRM 15","1x Medium Pulse Laser","1x Narc","1x Flamer"],"hs":"10 Clan Double"}]},{"c":"Quickdraw","t":60,"tech":"IS","v":[{"n":"QKD-4G","r":"Skirmisher","d":[2,3,1,0],"a":4,"s":5,"o":0,"b":"IF1,REAR1/1/-","m":[5,8,5],"pv":32,"bv":1192,"e":"Star League","f":["FreeRasalhague","Kurita","Liao","Marik","Mercenaries","Outworlds","StIvesCompact"],"w":["4x Medium Laser","1x LRM 10","1x SRM 4"],"hs":"13 Single"},{"n":"QKD-4H","r":"Skirmisher","d":[2,2,1,0],"a":4,"s":5,"o":1,"b":"IF1,REAR1/1/-","m":[5,8,5],"pv":30,"bv":1242,"e":"Early Succession War","f":["Liao","Mercenaries","StIvesCompact"],"w":["4x Medium Laser","1x LRM 10","1x SRM 4"],"hs":"13 Single"},{"n":"QKD-5A","r":"Skirmisher","d":[3,3,0,0],"a":4,"s":5,"o":0,"b":"REAR1/1/-","m":[5,8,5],"pv":31,"bv":1196,"e":"Late Succession War - LosTech","f":["Kurita","Liao","Mercenaries","StIvesCompact"],"w":["6x Medium Laser","1x SRM 4"],"hs":"17 Single"},{"n":"QKD-5K","r":"Skirmisher","d":[3,3,0,0],"a":5,"s":5,"o":0,"b":"REAR1/1/-","m":[5,8,5],"pv":33,"bv":1265,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Mercenaries","StIvesCompact","Steiner"],"w":["6x Medium Laser","1x SRM 4"],"hs":"17 IS Double"},{"n":"QKD-5M","r":"Skirmisher","d":[2,2,1,0],"a":5,"s":5,"o":0,"b":"CASE,IF1,REAR1/1/-","m":[5,8,5],"pv":31,"bv":1237,"e":"Late Succession War - Renaissance","f":["Canopus","FreeRasalhague","Liao","Marian","StIvesCompact"],"w":["4x Medium Laser","1x LRM 10","1x SRM 4 (OS)"],"hs":"13 IS Double"}]},{"c":"Raven","t":35,"tech":"IS","v":[{"n":"RVN-1X","r":"Scout","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"ECM,LPRB,RCN","m":[5,8,0],"pv":23,"bv":639,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Mercenaries"],"w":["2x Medium Laser","1x SRM 6"],"hs":"12 Single"},{"n":"RVN-3X","r":"Scout","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"ECM,LPRB,RCN,TSM","m":[5,8,0],"pv":24,"bv":691,"e":"Late Succession War - Renaissance","f":["Mercenaries"],"w":["2x Medium Laser","1x SRM 6"],"hs":"12 Single"},{"n":"RVN-2X","r":"Striker","d":[2,2,0,0],"a":3,"s":3,"o":1,"b":"","m":[5,8,0],"pv":22,"bv":887,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Mercenaries"],"w":["2x Medium Laser","1x Large Laser","1x SRM 6"],"hs":"12 Single"},{"n":"RVN-4X","r":"Striker","d":[3,2,0,0],"a":4,"s":3,"o":0,"b":"","m":[5,8,5],"pv":24,"bv":820,"e":"Late Succession War - Renaissance","f":["Mercenaries"],"w":["2x Machine Gun","2x Medium Laser","1x SRM 6"],"hs":"12 Single"},{"n":"RVN-3L","r":"Scout","d":[2,2,0,0],"a":3,"s":2,"o":0,"b":"CASE,ECM,PRB,RCN,SNARC,TAG","m":[6,9,0],"pv":26,"bv":708,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","FreeRasalhague","Marik","Mercenaries","StIvesCompact"],"w":["1x Narc","2x Medium Laser","1x SRM 6","1x TAG"],"hs":"11 Single"}]},{"c":"Raven II","t":40,"tech":"IS","v":[{"n":"RVN-5X","r":"Scout","d":[2,1,0,0],"a":4,"s":2,"o":1,"b":"AECM,BH,IF0*,RCN,STL,TSEMP1","m":[7,11,0],"pv":43,"bv":1858,"e":"Late Republic","f":["FreeRasalhague"],"w":["1x TSEMP Cannon","2x ER Medium Laser","1x MML 5"],"hs":"10 IS Double"}]},{"c":"Raven X","t":35,"tech":"IS","v":[{"n":"RVN-3X","r":"Scout","d":[3,3,0,0],"a":3,"s":1,"o":0,"b":"AECM,AMS,BH,CASE,RCN","m":[6,9,0],"pv":31,"bv":1021,"e":"Jihad","f":["ComStar","Mercenaries"],"w":["2x Medium X-Pulse Laser","1x MRM 20","1x Laser AMS"],"hs":"10 IS Double"}]},{"c":"Rifleman","t":60,"tech":"IS","v":[{"n":"RFL-1N","r":"Brawler","d":[2,2,0,0],"a":4,"s":4,"o":1,"b":"ENE","m":[4,6,0],"pv":22,"bv":931,"e":"Age of War","f":["Canopus","Davion","FedSuns","FreeRasalhague","Marian","Marik","Mercenaries","StIvesCompact"],"w":["2x Large Laser","2x Medium Laser"],"hs":"12 Single"},{"n":"RFL-2N","r":"Sniper","d":[2,3,2,0],"a":4,"s":4,"o":1,"b":"ENE","m":[4,6,0],"pv":26,"bv":1093,"e":"Age of War","f":["Mercenaries","StIvesCompact"],"w":["2x PPC","4x Medium Laser"],"hs":"16 Single"},{"n":"RFL-3N","r":"Sniper","d":[2,2,1,0],"a":4,"s":5,"o":2,"b":"","m":[4,6,0],"pv":26,"bv":1039,"e":"Star League","f":["Kurita","Liao","Marik","StIvesCompact"],"w":["2x Large Laser","2x AC/5","2x Medium Laser"],"hs":"10 Single"},{"n":"C","r":"Sniper","d":[2,2,2,0],"a":4,"s":5,"o":1,"b":"FLK0*/0*/0*,OVL","m":[4,6,0],"pv":26,"bv":1335,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanWolf","Davion","FedCom","FedSuns","Kurita"],"w":["2x Large Pulse Laser","2x LB 5-X AC"],"hs":"12 Single"},{"n":"RFL-4D","r":"Sniper","d":[2,2,2,0],"a":4,"s":5,"o":2,"b":"ENE","m":[4,6,0],"pv":27,"bv":1173,"e":"Late Succession War - Renaissance","f":["Davion","FedSuns","Mercenaries","StIvesCompact"],"w":["2x PPC","2x Large Laser"],"hs":"15 Single"}]},{"c":"Rifleman II","t":80,"tech":"IS","v":[{"n":"RFL-3N-2","r":"Brawler","d":[5,5,2,0],"a":6,"s":4,"o":0,"b":"FLK1/1/1,PRB,RCN","m":[4,6,0],"pv":41,"bv":1543,"e":"Star League","f":["ClanGhostBear","Mercenaries"],"w":["2x LB 10-X AC","2x Large Pulse Laser","2x Medium Laser"],"hs":"14 IS Double"}]},{"c":"Rifleman IIC","t":65,"tech":"C","v":[{"n":"2","r":"Sniper","d":[1,2,2,0],"a":7,"s":5,"o":0,"b":"CASE","m":[4,6,3],"pv":31,"bv":1345,"e":"Late Succession War - LosTech","f":["ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanGoliathScorpion","ClanIceHellion","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanWolf","StIvesCompact"],"w":["4x Ultra AC/2"],"hs":"10 Clan Double"},{"n":"3","r":"Juggernaut","d":[4,4,1,0],"a":7,"s":5,"o":0,"b":"CASE,PRB,RCN","m":[3,5,3],"pv":40,"bv":1733,"e":"Civil War","f":["ClanBloodSpirit","ClanDiamondShark","ClanIceHellion","Davion","FedSuns","StIvesCompact"],"w":["2x Heavy Large Laser","2x Ultra AC/2"],"hs":"21 Clan Double"},{"n":"4","r":"Sniper","d":[7,5,4,0],"a":7,"s":5,"o":0,"b":"CASE","m":[3,5,3],"pv":45,"bv":2140,"e":"Civil War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanIceHellion","Davion","FedSuns"],"w":["2x ATM 9","2x Large Pulse Laser"],"hs":"16 Clan Double"},{"n":"5","r":"Skirmisher","d":[5,5,3,0],"a":7,"s":5,"o":0,"b":"ENE,JMPS1","m":[3,5,5],"pv":46,"bv":2343,"e":"Jihad","f":["ClanDiamondShark","ClanJadeFalcon","Davion","FedCom","FedSuns","Kurita","Marik","StIvesCompact"],"w":["3x ER Large Laser","2x Medium Pulse Laser"],"hs":"19 Clan Double"},{"n":"6","r":"Sniper","d":[4,4,4,0],"a":7,"s":5,"o":0,"b":"AMS,CASE,FLK4/4/4,PRB,RCN","m":[3,5,0],"pv":43,"bv":2251,"e":"Jihad","f":["ClanDiamondShark","ClanHellsHorses"],"w":["2x HAG/30","2x Anti-Missile System"],"hs":"10 Clan Double"}]},{"c":"Rifleman III","t":90,"tech":"IS","v":[{"n":"RF2-A","r":"Brawler","d":[4,4,4,0],"a":6,"s":4,"o":1,"b":"ECM,OVL,STL","m":[2,3,0],"pv":39,"bv":1819,"e":"Star League","f":["ComStar","Mercenaries"],"w":["4x Gauss Rifle"],"hs":"10 Single"}]},{"c":"Ryoken","t":55,"tech":"C","v":[{"n":"A","r":"Striker","d":[5,5,2,0],"a":6,"s":3,"o":2,"b":"CASE,IF1,OMNI","m":[6,9,0],"pv":45,"bv":2319,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Kurita","StIvesCompact","StarLeague"],"w":["4x Medium Pulse Laser","1x LRM 20","2x Streak SRM 6"],"hs":"10 Clan Double"},{"n":"B","r":"Striker","d":[4,4,0,0],"a":6,"s":3,"o":3,"b":"CASE,OMNI","m":[6,9,0],"pv":39,"bv":2281,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Kurita","StIvesCompact","StarLeague"],"w":["1x Ultra AC/20","6x ER Medium Laser"],"hs":"13 Clan Double"},{"n":"C","r":"Striker","d":[4,4,2,0],"a":6,"s":3,"o":0,"b":"CASE,FLK1/1/1,OMNI","m":[6,9,0],"pv":39,"bv":1881,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Kurita","StIvesCompact","StarLeague"],"w":["1x LB 10-X AC","1x Large Pulse Laser","2x Medium Pulse Laser"],"hs":"10 Clan Double"},{"n":"D","r":"Missile Boat","d":[3,3,3,0],"a":6,"s":3,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI,SNARC","m":[6,9,0],"pv":39,"bv":1863,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Kurita","StIvesCompact","StarLeague"],"w":["2x LRM 20","2x SRM 2","1x Narc"],"hs":"10 Clan Double"},{"n":"Prime","r":"Striker","d":[5,5,2,0],"a":6,"s":3,"o":0,"b":"ENE,OMNI","m":[6,9,0],"pv":43,"bv":2073,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Davion","FedSuns","Kurita","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","3x ER Medium Laser"],"hs":"22 Clan Double"}]},{"c":"Ryoken II","t":75,"tech":"C","v":[{"n":"2","r":"Sniper","d":[5,5,5,0],"a":6,"s":4,"o":0,"b":"CASE,IF1,LRM1/1/1","m":[5,8,0],"pv":48,"bv":2141,"e":"Jihad","f":["ClanGhostBear"],"w":["2x Ultra AC/10","2x LRM 15"],"hs":"10 Clan Double"},{"n":"3","r":"Sniper","d":[5,4,4,0],"a":6,"s":4,"o":0,"b":"CASE,FLK3/2/2,IF1,LRM1/1/1","m":[5,8,0],"pv":44,"bv":2336,"e":"Jihad","f":["ClanGhostBear","ClanHellsHorses"],"w":["2x HAG/20","2x LRM 15"],"hs":"10 Clan Double"},{"n":"(Tassa)","r":"Brawler","d":[5,5,3,0],"a":8,"s":4,"o":2,"b":"CASE","m":[5,8,5],"pv":52,"bv":3103,"e":"Late Republic","f":["ComStar","Mercenaries"],"w":["2x Streak SRM 6","2x ER PPC","2x ER Medium Laser"],"hs":"15 Clan Double"}]},{"c":"Ryoken III","t":55,"tech":"C","v":[{"n":"A","r":"Striker","d":[6,6,3,0],"a":6,"s":3,"o":3,"b":"CR,DN,ENE,OMNI","m":[6,9,0],"pv":50,"bv":3500,"e":"Dark Age","f":["ClanWolf"],"w":["2x ER Large Laser","4x ER Medium Laser","6x ER Small Laser"],"hs":"16 Clan Double"},{"n":"B","r":"Striker","d":[5,5,0,0],"a":6,"s":3,"o":0,"b":"CASEII,CR,DN,ECM,FLK1/1/-,OMNI","m":[6,9,0],"pv":57,"bv":2851,"e":"Dark Age","f":["ClanWolf"],"w":["3x Improved Heavy Medium Laser","1x LB 20-X AC"],"hs":"13 Clan Double"},{"n":"C","r":"Striker","d":[5,4,1,0],"a":6,"s":3,"o":2,"b":"CASE,CR,DN,OMNI","m":[6,9,0],"pv":40,"bv":3175,"e":"Dark Age","f":["ClanWolf"],"w":["1x ATM 9","4x ER Medium Laser","1x Plasma Rifle"],"hs":"12 Clan Double"},{"n":"D","r":"Scout","d":[5,5,2,0],"a":6,"s":3,"o":1,"b":"CASEII,CR,DN,ECM,LPRB,OMNI,RCN,WAT","m":[6,9,0],"pv":49,"bv":2545,"e":"Dark Age","f":["ClanWolf"],"w":["4x Improved Heavy Medium Laser","1x Ultra AC/10"],"hs":"14 Clan Double"},{"n":"E","r":"Sniper","d":[3,3,3,0],"a":6,"s":3,"o":0,"b":"CASE,CR,DN,OMNI","m":[6,9,6],"pv":36,"bv":3102,"e":"Dark Age","f":["ClanWolf"],"w":["1x ER PPC","1x Gauss Rifle"],"hs":"10 Clan Double"}]},{"c":"Ryoken III-XP","t":55,"tech":"IS","v":[{"n":"A","r":"Striker","d":[4,4,3,0],"a":6,"s":3,"o":4,"b":"CR,DN,ENE,OMNI,RHS,TSM","m":[6,9,0],"pv":44,"bv":3777,"e":"Dark Age","f":["ClanWolf","Mercenaries"],"w":["2x ER Large Laser","4x ER Medium Laser","6x ER Small Laser"],"hs":"12 Clan Double"},{"n":"B","r":"Striker","d":[4,4,0,0],"a":6,"s":3,"o":4,"b":"CASEII,CR,DN,ECM,OMNI,TSM","m":[6,9,0],"pv":55,"bv":3613,"e":"Dark Age","f":["ClanWolf","Mercenaries"],"w":["1x Ultra AC/20","5x Improved Heavy Medium Laser"],"hs":"11 Clan Double"},{"n":"C","r":"Striker","d":[4,4,1,0],"a":6,"s":3,"o":3,"b":"CASE,CR,DN,OMNI,TSEMP1,TSM","m":[6,9,0],"pv":46,"bv":4387,"e":"Dark Age","f":["ClanWolf","Mercenaries"],"w":["1x ATM 9","1x TSEMP Cannon","6x ER Medium Laser"],"hs":"11 Clan Double"},{"n":"D","r":"Striker","d":[4,3,1,0],"a":6,"s":3,"o":1,"b":"CASEII,CR,DN,MEL,OMNI,TSM","m":[6,9,0],"pv":37,"bv":2483,"e":"Dark Age","f":["ClanWolf","Mercenaries"],"w":["1x Rotary AC/2","1x ER Medium Laser","2x ER Small Laser","1x Bombast Laser","2x ER Micro Laser"],"hs":"11 Clan Double"},{"n":"Prime","r":"Striker","d":[4,4,3,0],"a":6,"s":3,"o":2,"b":"CASE,CR,DN,OMNI,SRM1/1,TSM","m":[6,9,0],"pv":42,"bv":3013,"e":"Dark Age","f":["ClanWolf","Mercenaries"],"w":["2x ER Large Pulse Laser","2x ER Medium Pulse Laser","2x SRM 6"],"hs":"13 Clan Double"}]},{"c":"Shadow Cat","t":45,"tech":"C","v":[{"n":"A","r":"Sniper","d":[3,3,2,0],"a":4,"s":2,"o":1,"b":"CASE,OMNI,PRB,RCN,JMPW1","m":[6,9,6],"pv":42,"bv":2220,"e":"Late Succession War - LosTech","f":["ClanBloodSpirit","ClanDiamondShark","ClanFireMandrill","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Kurita","Marik","StIvesCompact"],"w":["2x ER Large Laser","1x Streak SRM 6"],"hs":"13 Clan Double"},{"n":"B","r":"Missile Boat","d":[4,4,3,0],"a":4,"s":2,"o":0,"b":"CASE,ECM,IF2,OMNI,PRB,RCN,JMPW1","m":[6,9,6],"pv":51,"bv":2420,"e":"Late Succession War - LosTech","f":["ClanBloodSpirit","ClanDiamondShark","ClanFireMandrill","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Kurita","Marik","StIvesCompact"],"w":["2x LRM 15","2x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"Prime","r":"Striker","d":[3,3,2,0],"a":4,"s":2,"o":0,"b":"CASE,OMNI,PRB,RCN,JMPW1","m":[6,9,6],"pv":41,"bv":2156,"e":"Late Succession War - LosTech","f":["ClanBloodSpirit","ClanDiamondShark","ClanFireMandrill","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Kurita","Marik","StIvesCompact"],"w":["2x ER Medium Laser","1x Gauss Rifle"],"hs":"10 Clan Double"},{"n":"TC","r":"Scout","d":[2,2,1,0],"a":4,"s":2,"o":0,"b":"CASE,FLK1/1/1,OMNI,PRB,RCN,JMPW1","m":[6,9,6],"pv":35,"bv":1378,"e":"Clan Invasion","f":["ClanDiamondShark","ClanFireMandrill","ClanJadeFalcon","ClanNovacat","ClanStarAdder","Kurita","Marik","StIvesCompact"],"w":["2x Small Pulse Laser","1x LB 10-X AC","1x SRM 4"],"hs":"10 Clan Double"},{"n":"M","r":"Striker","d":[3,3,3,0],"a":4,"s":2,"o":1,"b":"ENE,JMPW1,OMNI","m":[6,9,6],"pv":40,"bv":2438,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanDiamondShark","ClanFireMandrill","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Kurita","Marik","StIvesCompact"],"w":["2x Large Pulse Laser","2x ER Medium Laser"],"hs":"13 Clan Double"}]},{"c":"Shadow Cat II","t":60,"tech":"C","v":[{"n":"2","r":"Skirmisher","d":[3,3,3,0],"a":5,"s":3,"o":0,"b":"CASE,IF1,JMPS1,LRM1/1/1","m":[6,9,6],"pv":42,"bv":2106,"e":"Jihad","f":["ClanJadeFalcon"],"w":["1x ER Large Pulse Laser","2x LRM 10","1x ER Medium Pulse Laser"],"hs":"11 Clan Double"},{"n":"3","r":"Skirmisher","d":[4,4,1,0],"a":5,"s":3,"o":2,"b":"CASE","m":[6,9,6],"pv":38,"bv":2387,"e":"Early Republic","f":["ClanJadeFalcon"],"w":["1x ER Large Laser","4x Streak SRM 6","1x ER Medium Laser"],"hs":"11 Clan Double"},{"n":"4","r":"Sniper","d":[3,3,3,0],"a":5,"s":3,"o":0,"b":"CASE,IF1,LRM1/1/1","m":[6,9,5],"pv":35,"bv":1986,"e":"Early Republic","f":["ClanJadeFalcon"],"w":["1x Gauss Rifle","2x LRM 10"],"hs":"10 Clan Double"}]},{"c":"Shadow Cat III","t":45,"tech":"C","v":[{"n":"A","r":"Sniper","d":[2,2,2,0],"a":5,"s":2,"o":0,"b":"ENE,OMNI","m":[6,9,8],"pv":37,"bv":2005,"e":"Late Republic","f":["ClanNovacat","Kurita","StIvesCompact"],"w":["2x ER Large Laser"],"hs":"13 Clan Double"},{"n":"B","r":"Striker","d":[4,4,1,0],"a":5,"s":2,"o":0,"b":"AECM,CASE,JMPW1,OMNI,PRB,RCN","m":[6,9,6],"pv":52,"bv":2183,"e":"Late Republic","f":["ClanNovacat","Kurita","StIvesCompact"],"w":["2x ER Medium Laser","4x ATM 3"],"hs":"10 Clan Double"},{"n":"C","r":"Striker","d":[3,3,0,0],"a":5,"s":2,"o":0,"b":"CASE,FLK1/1/-,OMNI","m":[6,9,0],"pv":39,"bv":2153,"e":"Late Republic","f":["ClanNovacat","Kurita","StIvesCompact"],"w":["1x LB 20-X AC","1x Improved Heavy Large Laser"],"hs":"10 Clan Double"},{"n":"Prime","r":"Striker","d":[3,4,2,0],"a":5,"s":2,"o":0,"b":"CASE,OMNI","m":[6,9,0],"pv":45,"bv":2021,"e":"Late Republic","f":["ClanNovacat","Kurita","StIvesCompact"],"w":["1x Gauss Rifle","2x Medium Pulse Laser"],"hs":"10 Clan Double"}]},{"c":"Shadow Hawk","t":55,"tech":"IS","v":[{"n":"SHD-1R","r":"Sniper","d":[1,1,1,0],"a":5,"s":4,"o":0,"b":"","m":[4,6,3],"pv":22,"bv":851,"e":"Age of War","f":["Canopus","FreeRasalhague","Marik","Mercenaries","StIvesCompact"],"w":["1x Medium Laser","1x AC/5"],"hs":"10 Single"},{"n":"SHD-2H","r":"Skirmisher","d":[2,2,1,0],"a":5,"s":5,"o":0,"b":"IF0*,JMPW1","m":[5,8,3],"pv":30,"bv":1064,"e":"Age of War","f":["Davion","FedSuns","Liao","StIvesCompact"],"w":["1x Medium Laser","1x AC/5","1x LRM 5","1x SRM 2"],"hs":"12 Single"},{"n":"SHD-2Hb","r":"Skirmisher","d":[3,3,1,0],"a":5,"s":5,"o":0,"b":"CASE,FLK1/1/1,JMPW1","m":[5,8,3],"pv":34,"bv":1354,"e":"Star League","f":["Davion","FedSuns","FreeRasalhague","Marik","StIvesCompact"],"w":["2x Medium Laser","1x LB 10-X AC","2x Streak SRM 2"],"hs":"11 IS Double"},{"n":"SHD-3H","r":"Skirmisher","d":[2,2,1,0],"a":5,"s":5,"o":0,"b":"IF0*,JMPW1","m":[5,8,3],"pv":30,"bv":1043,"e":"Star League","f":["Marian","StIvesCompact"],"w":["1x Medium Laser","1x AC/5","1x LRM 5","2x Machine Gun"],"hs":"12 Single"},{"n":"SHD-3H2","r":"Brawler","d":[3,2,1,0],"a":5,"s":5,"o":1,"b":"IF0*","m":[4,6,3],"pv":29,"bv":1112,"e":"Star League","f":["Davion","FedSuns","Mercenaries"],"w":["3x SRM 4","2x Small Laser","1x Medium Laser","1x AC/5","2x Vehicular Grenade Launcher","1x LRM 5","2x Machine Gun"],"hs":"10 Single"}]},{"c":"Shadow Hawk IIC","t":45,"tech":"C","v":[{"n":"2","r":"Striker","d":[3,3,2,0],"a":5,"s":4,"o":1,"b":"ENE","m":[6,9,6],"pv":35,"bv":1763,"e":"Early Succession War","f":["ClanGhostBear","ClanIceHellion"],"w":["3x Small Pulse Laser","2x ER Large Laser","1x ER Small Laser"],"hs":"10 Clan Double"},{"n":"3","r":"Striker","d":[4,3,0,0],"a":5,"s":4,"o":0,"b":"ENE","m":[6,9,6],"pv":33,"bv":1471,"e":"Clan Invasion","f":["ClanDiamondShark","ClanNovacat","StIvesCompact"],"w":["2x Micro Pulse Laser","2x ER Micro Laser","1x Heavy Large Laser","1x Medium Pulse Laser"],"hs":"14 Clan Double"},{"n":"4","r":"Striker","d":[4,4,1,0],"a":5,"s":4,"o":0,"b":"CASE","m":[6,9,6],"pv":37,"bv":1698,"e":"Clan Invasion","f":["ClanDiamondShark","ClanNovacat","StIvesCompact"],"w":["2x Medium Pulse Laser","1x ATM 6","1x ER Medium Laser"],"hs":"10 Clan Double"},{"n":"10","r":"Striker","d":[4,4,2,0],"a":5,"s":2,"o":0,"b":"CASE","m":[6,9,6],"pv":36,"bv":1760,"e":"Jihad","f":["ClanHellsHorses","ClanWolf"],"w":["2x Medium Pulse Laser","1x Ultra AC/10","1x ER Small Laser","1x Small Pulse Laser"],"hs":"10 Clan Double"},{"n":"5","r":"Scout","d":[1,1,0,0],"a":5,"s":4,"o":0,"b":"CASE,HT2/2/2","m":[6,9,6],"pv":27,"bv":1614,"e":"Jihad","f":["ClanDiamondShark","Davion","FedCom","FedSuns","Kurita","LyranAlliance","Marik","StIvesCompact","Steiner"],"w":["3x AP Gauss Rifle","2x Plasma Cannon"],"hs":"10 Clan Double"}]},{"c":"Spider","t":30,"tech":"IS","v":[{"n":"SDR-5V","r":"Scout","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[8,12,8],"pv":21,"bv":622,"e":"Star League","f":["Kurita","Liao","Marik","Outworlds","StIvesCompact","WordOfBlake"],"w":["2x Medium Laser"],"hs":"10 Single"},{"n":"SDR-5K","r":"Scout","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"JMPW1","m":[8,12,6],"pv":21,"bv":503,"e":"Early Succession War","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["2x Machine Gun","1x Medium Laser"],"hs":"10 Single"},{"n":"SDR-5D","r":"Scout","d":[1,1,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[8,12,8],"pv":21,"bv":524,"e":"Early Succession War","f":["Davion","FedSuns","Mercenaries"],"w":["1x Flamer","1x Medium Laser"],"hs":"10 Single"},{"n":"SDR-7M","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"ENE","m":[8,12,8],"pv":26,"bv":621,"e":"Clan Invasion","f":["Canopus","Davion","FedSuns","FreeRasalhague","Kurita","Marik","Mercenaries","StIvesCompact"],"w":["2x Medium Pulse Laser"],"hs":"10 Single"},{"n":"SDR-C","r":"Striker","d":[2,2,0,0],"a":2,"s":3,"o":0,"b":"C3S,ENE,MHQ1","m":[8,12,8],"pv":28,"bv":616,"e":"Clan Invasion","f":["Davion","FedSuns","Kurita","Marik","Mercenaries","StIvesCompact"],"w":["1x Medium Pulse Laser","1x Medium Laser"],"hs":"10 Single"}]},{"c":"Stalker","t":85,"tech":"IS","v":[{"n":"STK-3F","r":"Juggernaut","d":[3,4,2,0],"a":7,"s":7,"o":3,"b":"IF1","m":[3,5,0],"pv":42,"bv":1559,"e":"Star League","f":["Davion","FedSuns","Liao","Marik","StIvesCompact"],"w":["2x LRM 10","4x Medium Laser","2x Large Laser","2x SRM 6"],"hs":"20 Single"},{"n":"STK-3H","r":"Missile Boat","d":[3,4,2,0],"a":7,"s":7,"o":2,"b":"IF2,LRM1/1/2,SRM1/1","m":[3,5,0],"pv":42,"bv":1624,"e":"Star League","f":["FreeRasalhague","Liao","Mercenaries","Outworlds","StIvesCompact"],"w":["2x LRM 20","4x Medium Laser","2x SRM 6"],"hs":"20 Single"},{"n":"STK-3Fb","r":"Juggernaut","d":[4,5,4,0],"a":8,"s":7,"o":1,"b":"CASE,ECM,IF2","m":[3,5,0],"pv":51,"bv":2029,"e":"Star League","f":["ClanDiamondShark","FreeRasalhague","Marik","StIvesCompact"],"w":["2x LRM 15","4x Medium Laser","2x ER Large Laser"],"hs":"17 IS Double"},{"n":"STK-4N","r":"Juggernaut","d":[4,4,1,0],"a":7,"s":7,"o":2,"b":"IF1,SRM1/1","m":[3,5,0],"pv":41,"bv":1558,"e":"Early Succession War","f":["FreeRasalhague","Liao","Mercenaries","Outworlds","StIvesCompact"],"w":["4x Medium Laser","1x LRM 10","2x Large Laser","2x SRM 6"],"hs":"26 Single"},{"n":"STK-4P","r":"Juggernaut","d":[3,4,1,0],"a":7,"s":6,"o":2,"b":"IF1","m":[3,5,0],"pv":39,"bv":1461,"e":"Late Succession War - LosTech","f":["Canopus","StIvesCompact"],"w":["4x Medium Laser","1x LRM 10","2x Large Laser","2x SRM 6"],"hs":"20 Single"}]},{"c":"Stalker II","t":85,"tech":"IS","v":[{"n":"STK-9A","r":"Juggernaut","d":[3,4,2,0],"a":14,"s":7,"o":2,"b":"CASEII,CR,IF1","m":[3,5,0],"pv":53,"bv":2261,"e":"Dark Age","f":["FreeRasalhague","Marik","StIvesCompact"],"w":["8x Medium Laser","2x Extended LRM 10"],"hs":"10 IS Double"}]},{"c":"Stinger","t":20,"tech":"IS","v":[{"n":"STG-3R","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"","m":[6,9,6],"pv":14,"bv":359,"e":"Age of War","f":["Liao","StIvesCompact"],"w":["2x Machine Gun","1x Medium Laser"],"hs":"10 Single"},{"n":"STG-3G","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[6,9,6],"pv":14,"bv":497,"e":"Star League","f":["Kurita","Liao","Marik","StIvesCompact"],"w":["2x Medium Laser"],"hs":"10 Single"},{"n":"STG-3Gb","r":"Striker","d":[2,2,0,0],"a":2,"s":1,"o":0,"b":"ENE","m":[7,11,7],"pv":22,"bv":674,"e":"Star League","f":["ClanWolf","Marik","StIvesCompact"],"w":["3x Medium Laser","1x Small Laser"],"hs":"10 IS Double"},{"n":"C","r":"Scout","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"CASE","m":[6,9,6],"pv":18,"bv":592,"e":"Early Succession War","f":["ClanHellsHorses","ClanIceHellion","ClanStarAdder","ClanWolf"],"w":["2x Machine Gun","1x ER Medium Laser","1x Small Pulse Laser"],"hs":"10 Single"},{"n":"C 2","r":"Scout","d":[2,2,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[6,9,6],"pv":18,"bv":754,"e":"Early Succession War","f":["ClanBloodSpirit","ClanFireMandrill","ClanIceHellion","ClanSteelViper","ClanWolf"],"w":["2x ER Medium Laser","1x Small Pulse Laser"],"hs":"10 Single"}]},{"c":"Striker","t":80,"tech":"IS","v":[{"n":"STC-2C","r":"Brawler","d":[2,3,2,0],"a":7,"s":6,"o":1,"b":"","m":[4,6,0],"pv":36,"bv":1488,"e":"Star League","f":["FedCom","FreeRasalhague","Kurita","Marian","Mercenaries","Outworlds","StIvesCompact"],"w":["1x AC/5","1x Large Laser","1x PPC","3x Medium Laser"],"hs":"15 Single"},{"n":"STC-2S","r":"Brawler","d":[3,3,1,0],"a":7,"s":6,"o":1,"b":"","m":[4,6,0],"pv":36,"bv":1466,"e":"Early Succession War","f":["FedCom","Mercenaries"],"w":["1x AC/10","1x PPC","3x Medium Laser"],"hs":"15 Single"},{"n":"STC-2D","r":"Brawler","d":[3,3,2,0],"a":8,"s":6,"o":1,"b":"","m":[4,6,0],"pv":39,"bv":1644,"e":"Clan Invasion","f":["FreeRasalhague"],"w":["1x AC/5","1x Large Laser","1x ER PPC","2x Medium Pulse Laser"],"hs":"12 IS Double"},{"n":"STC-2L","r":"Juggernaut","d":[4,4,0,0],"a":7,"s":6,"o":0,"b":"ENE,FR,HT1/1/-","m":[4,6,0],"pv":39,"bv":1779,"e":"Late Republic","f":["FedCom","FreeRasalhague","Kurita","Marian","Mercenaries","Outworlds","StIvesCompact"],"w":["2x Plasma Rifle","3x Medium Laser"],"hs":"13 IS Double"}]},{"c":"Templar","t":85,"tech":"IS","v":[{"n":"TLR1-O","r":"Brawler","d":[6,6,2,0],"a":9,"s":4,"o":0,"b":"CASE,OMNI","m":[4,6,0],"pv":47,"bv":2045,"e":"Civil War","f":["Davion","FedSuns"],"w":["1x Large Pulse Laser","1x Medium Pulse Laser","1x Gauss Rifle","1x Streak SRM 4","2x ER Medium Laser"],"hs":"14 IS Double"},{"n":"TLR1-OA","r":"Brawler","d":[4,4,3,0],"a":9,"s":4,"o":0,"b":"CASE,ECM,OMNI","m":[4,6,4],"pv":45,"bv":2070,"e":"Civil War","f":["Davion","FedSuns"],"w":["1x ER PPC","1x Ultra AC/10","1x Streak SRM 6"],"hs":"14 IS Double"},{"n":"TLR1-OB","r":"Sniper","d":[4,4,3,0],"a":9,"s":4,"o":0,"b":"CASE,OMNI","m":[4,6,0],"pv":42,"bv":1806,"e":"Civil War","f":["Davion","FedSuns"],"w":["1x ER PPC","3x Rotary AC/2","2x ER Medium Laser"],"hs":"17 IS Double"},{"n":"TLR1-OC","r":"Brawler","d":[4,4,1,0],"a":9,"s":4,"o":3,"b":"CASE,FLK1/1/-,OMNI","m":[4,6,4],"pv":43,"bv":2063,"e":"Civil War","f":["Davion","FedSuns"],"w":["1x ER PPC","5x Medium Pulse Laser","1x LB 20-X AC","1x ER Medium Laser"],"hs":"14 IS Double"},{"n":"TLR1-OD","r":"Brawler","d":[3,4,2,0],"a":9,"s":4,"o":0,"b":"CASE,OMNI","m":[4,6,0],"pv":40,"bv":1840,"e":"Civil War","f":["Davion","FedSuns"],"w":["2x Large X-Pulse Laser","2x Light Gauss Rifle"],"hs":"13 IS Double"}]},{"c":"Templar III","t":85,"tech":"IS","v":[{"n":"TLR2-O","r":"Brawler","d":[4,4,3,0],"a":9,"s":5,"o":1,"b":"CASE,OMNI","m":[4,6,0],"pv":45,"bv":2028,"e":"Early Republic","f":["Davion","FedSuns"],"w":["2x ER PPC","2x ER Medium Laser","1x SRM 4","2x ER Small Laser"],"hs":"17 IS Double"},{"n":"TLR2-OA","r":"Brawler","d":[4,4,1,0],"a":9,"s":5,"o":1,"b":"CASE,IF1,OMNI","m":[4,6,0],"pv":44,"bv":1677,"e":"Early Republic","f":["Davion","FedSuns"],"w":["2x Large Pulse Laser","2x Medium Pulse Laser","2x MML 7"],"hs":"13 IS Double"},{"n":"TLR2-OB","r":"Skirmisher","d":[3,3,1,0],"a":9,"s":5,"o":1,"b":"ENE,MEL,OMNI,JMPW1","m":[4,6,4],"pv":46,"bv":1918,"e":"Early Republic","f":["Davion","FedSuns"],"w":["1x ER PPC","6x Small X-Pulse Laser","1x ER Small Laser"],"hs":"13 IS Double"},{"n":"TLR2-J 'Arthur'","r":"Skirmisher","d":[6,6,4,0],"a":9,"s":5,"o":1,"b":"CASEII,MHQ1,OMNI","m":[4,6,0],"pv":53,"bv":2722,"e":"Dark Age","f":["ComStar","Davion","FedSuns"],"w":["2x ER PPC","2x ER Medium Laser","1x Streak SRM 6","1x ER Small Laser"],"hs":"17 IS Double"},{"n":"TLR2-OC","r":"Brawler","d":[5,5,0,0],"a":9,"s":5,"o":1,"b":"CASE,OMNI","m":[4,6,0],"pv":45,"bv":1993,"e":"Late Republic","f":["Davion","FedSuns"],"w":["1x Large Re-engineered Laser","1x Rotary AC/5","1x Streak SRM 6","2x ER Medium Laser","1x ER Small Laser"],"hs":"13 IS Double"}]},{"c":"Thor","t":70,"tech":"C","v":[{"n":"A","r":"Sniper","d":[3,4,3,0],"a":6,"s":4,"o":0,"b":"CASE,OMNI","m":[5,8,5],"pv":40,"bv":2145,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Gauss Rifle","1x Large Pulse Laser","1x SRM 6"],"hs":"14 Clan Double"},{"n":"B","r":"Missile Boat","d":[4,4,3,0],"a":6,"s":4,"o":0,"b":"AMS,CASE,IF2,LRM2/2/2,OMNI,SNARC,SRM1/1","m":[5,8,5],"pv":45,"bv":2159,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x LRM 20","2x SRM 4","1x Anti-Missile System","1x Narc"],"hs":"14 Clan Double"},{"n":"C","r":"Skirmisher","d":[5,5,1,0],"a":6,"s":4,"o":0,"b":"CASE,OMNI","m":[5,8,5],"pv":43,"bv":2379,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x Ultra AC/20","1x ER Large Laser","1x ER Small Laser","1x Streak SRM 6"],"hs":"14 Clan Double"},{"n":"D","r":"Sniper","d":[5,4,3,0],"a":6,"s":4,"o":0,"b":"AMS,CASE,OMNI","m":[5,8,5],"pv":43,"bv":2643,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","2x ER Medium Laser","2x Machine Gun","2x Anti-Missile System"],"hs":"20 Clan Double"},{"n":"Prime","r":"Sniper","d":[4,4,4,0],"a":6,"s":4,"o":0,"b":"CASE,FLK1/1/1,IF1,OMNI","m":[5,8,5],"pv":43,"bv":2298,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGhostBear","ClanHellsHorses","ClanIceHellion","ClanJadeFalcon","ClanSmokeJaguar","ClanStarAdder","ClanSteelViper","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x LB 10-X AC","1x ER PPC","1x LRM 15"],"hs":"14 Clan Double"}]},{"c":"Thor II","t":70,"tech":"C","v":[{"n":"(Prime)","r":"Skirmisher","d":[5,5,3,0],"a":6,"s":4,"o":1,"b":"CASE,IF1,OMNI","m":[5,8,5],"pv":47,"bv":2554,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x Ultra AC/5","4x ER Medium Laser","1x LRM 15"],"hs":"14 Clan Double"},{"n":"A","r":"Sniper","d":[4,4,4,0],"a":6,"s":4,"o":0,"b":"CASE,FLK1/1/1,IF1,LRM1/1/1,OMNI","m":[5,8,5],"pv":43,"bv":2473,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["1x LB 10-X AC","1x ER PPC","1x LRM 15","1x LRM 5"],"hs":"14 Clan Double"},{"n":"B","r":"Missile Boat","d":[7,6,4,0],"a":6,"s":4,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI","m":[5,8,0],"pv":53,"bv":2354,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x LRM 15","1x ATM 9","1x ATM 6","2x LRM 5","2x ER Small Laser"],"hs":"14 Clan Double"},{"n":"C","r":"Skirmisher","d":[5,4,3,0],"a":6,"s":4,"o":2,"b":"CASE,OMNI","m":[5,8,0],"pv":43,"bv":2351,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x Large Pulse Laser","1x Ultra AC/20","1x Streak SRM 4","1x Flamer"],"hs":"14 Clan Double"},{"n":"D","r":"Sniper","d":[5,4,3,0],"a":6,"s":4,"o":0,"b":"CASE,IF1,OMNI","m":[5,8,5],"pv":43,"bv":2878,"e":"Early Republic","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","ClanWolf","Liao","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","2x ER Medium Laser","1x LRM 15"],"hs":"22 Clan Double"}]},{"c":"Thug","t":80,"tech":"IS","v":[{"n":"THG-11E","r":"Brawler","d":[4,4,2,0],"a":8,"s":6,"o":0,"b":"CASE,SRM2/2","m":[4,6,0],"pv":41,"bv":1640,"e":"Star League","f":["Canopus","Davion","FedSuns","FreeRasalhague","Kurita","Marian","Marik","Outworlds","StIvesCompact"],"w":["2x PPC","2x SRM 6"],"hs":"18 IS Double"},{"n":"THG-11Eb","r":"Brawler","d":[4,4,2,0],"a":8,"s":6,"o":0,"b":"CASE,SRM2/2","m":[4,6,0],"pv":41,"bv":1759,"e":"Star League","f":["Davion","FedSuns","Kurita","Marik","StIvesCompact"],"w":["2x ER PPC","2x SRM 6"],"hs":"18 IS Double"},{"n":"THG-11ECX (Jose)","r":"Brawler","d":[3,3,2,0],"a":8,"s":4,"o":2,"b":"ECM,MHQ1,SRM2/2,STL","m":[4,6,4],"pv":43,"bv":1668,"e":"Star League","f":["ComStar","Mercenaries","StIvesCompact"],"w":["2x ER Large Laser","5x SRM 6"],"hs":"14 IS Double"},{"n":"THG-10E","r":"Brawler","d":[3,3,2,0],"a":8,"s":6,"o":1,"b":"SRM1/1","m":[4,6,0],"pv":39,"bv":1501,"e":"Early Succession War","f":["Canopus","FreeRasalhague","Kurita","Marian","Marik","Mercenaries","StIvesCompact"],"w":["2x PPC","2x SRM 4"],"hs":"19 Single"},{"n":"THG-12E","r":"Brawler","d":[4,4,2,0],"a":8,"s":6,"o":0,"b":"C3I,CASE,MHQ2,SRM1/1","m":[4,6,0],"pv":45,"bv":1751,"e":"Civil War","f":["Mercenaries"],"w":["2x ER PPC","2x SRM 6"],"hs":"17 IS Double"}]},{"c":"Thunderbolt","t":65,"tech":"IS","v":[{"n":"TDR-1C","r":"Missile Boat","d":[2,2,1,0],"a":7,"s":5,"o":2,"b":"IF1","m":[3,5,0],"pv":33,"bv":1237,"e":"Age of War","f":["FedCom","FreeRasalhague","Mercenaries","StIvesCompact"],"w":["2x Machine Gun","1x Large Laser","3x Medium Laser","1x LRM 15","1x SRM 2"],"hs":"10 Single"},{"n":"TDR-5S","r":"Brawler","d":[3,3,1,0],"a":7,"s":5,"o":1,"b":"IF1","m":[4,6,0],"pv":36,"bv":1335,"e":"Age of War","f":["Canopus","Liao","Marian","StIvesCompact"],"w":["2x Machine Gun","1x Large Laser","3x Medium Laser","1x LRM 15","1x SRM 2"],"hs":"15 Single"},{"n":"TDR-5Sb","r":"Brawler","d":[4,4,3,0],"a":7,"s":5,"o":1,"b":"CASE,IF1","m":[4,6,0],"pv":41,"bv":1613,"e":"Star League","f":["Canopus","ClanBloodSpirit","ClanFireMandrill","ClanGoliathScorpion","ClanHellsHorses","ClanJadeFalcon","ClanSmokeJaguar","ClanSteelViper","ClanWolf","ComStar","Davion","FedCom","FedSuns","FreeRasalhague","Kurita","Liao","Marian","Marik","Mercenaries","StIvesCompact"],"w":["2x Small Pulse Laser","1x ER PPC","3x Medium Laser","1x LRM 15","1x Streak SRM 2"],"hs":"14 IS Double"},{"n":"TDR-5D","r":"Brawler","d":[3,3,1,0],"a":7,"s":5,"o":0,"b":"AC2/2/-,IF1","m":[4,6,0],"pv":35,"bv":1231,"e":"Early Succession War","f":["Davion","FedSuns","Mercenaries","StIvesCompact"],"w":["1x LRM 10","1x AC/20"],"hs":"14 Single"},{"n":"C","r":"Sniper","d":[4,4,3,0],"a":7,"s":5,"o":0,"b":"ENE","m":[4,6,0],"pv":39,"bv":1671,"e":"Early Succession War","f":["ClanBloodSpirit","ClanFireMandrill","ClanGoliathScorpion","ClanHellsHorses","ClanJadeFalcon","ClanSmokeJaguar","ClanSteelViper","ClanWolf","Davion","FedCom","FedSuns","Kurita"],"w":["1x ER Medium Laser","2x ER Small Laser","1x Large Pulse Laser","1x ER Large Laser"],"hs":"24 Single"}]},{"c":"Thunderbolt IIC","t":70,"tech":"IS","v":[{"n":"2","r":"Skirmisher","d":[4,4,2,0],"a":7,"s":6,"o":2,"b":"CASE,ECM","m":[4,6,4],"pv":43,"bv":2174,"e":"Early Republic","f":["ClanJadeFalcon"],"w":["1x Small Pulse Laser","1x ER Large Pulse Laser","3x Medium Pulse Laser","1x Improved Heavy Large Laser"],"hs":"15 Clan Double"}]},{"c":"Trebuchet","t":50,"tech":"IS","v":[{"n":"TBT-3C","r":"Missile Boat","d":[4,5,3,0],"a":4,"s":2,"o":0,"b":"CASE,IF2","m":[6,9,0],"pv":39,"bv":1342,"e":"Star League","f":["ClanWolf","Marik","Mercenaries","StIvesCompact"],"w":["2x LRM 15","4x Medium Laser"],"hs":"10 IS Double"},{"n":"TBT-5N","r":"Missile Boat","d":[2,2,2,0],"a":4,"s":4,"o":1,"b":"IF1","m":[5,8,0],"pv":29,"bv":1191,"e":"Early Succession War","f":["FreeRasalhague","Liao","Marik","StIvesCompact"],"w":["2x LRM 15","3x Medium Laser"],"hs":"10 Single"},{"n":"TBT-5J","r":"Skirmisher","d":[2,3,1,0],"a":4,"s":4,"o":0,"b":"IF1","m":[5,8,5],"pv":30,"bv":1191,"e":"Early Succession War","f":["Marik","Mercenaries"],"w":["3x Medium Laser","1x LRM 15"],"hs":"15 Single"},{"n":"TBT-5S","r":"Skirmisher","d":[4,4,0,0],"a":4,"s":4,"o":0,"b":"SRM2/2","m":[5,8,0],"pv":33,"bv":984,"e":"Early Succession War","f":["FreeRasalhague","Marik","Mercenaries","StIvesCompact"],"w":["2x SRM 6","3x Medium Laser"],"hs":"18 Single"},{"n":"TBT-7K","r":"Sniper","d":[2,2,2,0],"a":4,"s":4,"o":0,"b":"","m":[5,8,0],"pv":27,"bv":996,"e":"Late Succession War - Renaissance","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["1x SRM 2","1x AC/5","1x PPC"],"hs":"11 Single"}]},{"c":"Turkina","t":95,"tech":"C","v":[{"n":"A","r":"Missile Boat","d":[5,6,6,0],"a":10,"s":5,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI","m":[3,5,3],"pv":56,"bv":2906,"e":"Clan Invasion","f":["ClanCoyote","ClanFireMandrill","ClanHellsHorses","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanWolf"],"w":["2x Gauss Rifle","2x LRM 20"],"hs":"15 Clan Double"},{"n":"B","r":"Juggernaut","d":[7,7,5,0],"a":10,"s":5,"o":1,"b":"ENE,OMNI","m":[3,5,3],"pv":58,"bv":3420,"e":"Clan Invasion","f":["ClanCoyote","ClanFireMandrill","ClanHellsHorses","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanWolf"],"w":["2x Large Pulse Laser","2x ER Large Laser","2x ER Medium Laser","2x Medium Pulse Laser"],"hs":"25 Clan Double"},{"n":"C","r":"Juggernaut","d":[6,5,3,0],"a":10,"s":5,"o":2,"b":"CASE,FLK1/1/-,OMNI,PRB,RCN","m":[3,5,3],"pv":54,"bv":2798,"e":"Clan Invasion","f":["ClanCoyote","ClanFireMandrill","ClanHellsHorses","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanWolf"],"w":["2x Flamer","1x LB 20-X AC","2x Large Pulse Laser","2x Medium Pulse Laser","1x Streak SRM 6","2x Machine Gun"],"hs":"17 Clan Double"},{"n":"Prime","r":"Sniper","d":[5,6,6,0],"a":10,"s":5,"o":0,"b":"CASE,FLK1/1/1,IF2,LRM2/2/2,OMNI","m":[3,5,3],"pv":56,"bv":2944,"e":"Clan Invasion","f":["ClanCoyote","ClanFireMandrill","ClanHellsHorses","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanWolf"],"w":["2x LB 5-X AC","2x ER PPC","2x LRM 15"],"hs":"19 Clan Double"},{"n":"M","r":"Sniper","d":[4,4,4,0],"a":10,"s":5,"o":1,"b":"CASE,FLK1/1/1,IF1,OMNI","m":[3,5,3],"pv":49,"bv":2495,"e":"Clan Invasion","f":["ClanCoyote","ClanFireMandrill","ClanHellsHorses","ClanJadeFalcon","ClanNovacat","ClanSmokeJaguar","ClanWolf"],"w":["2x ER Large Laser","2x LB 5-X AC","2x LB 2-X AC","2x LRM 5","1x Medium Pulse Laser"],"hs":"16 Clan Double"}]},{"c":"Uller","t":30,"tech":"C","v":[{"n":"A","r":"Sniper","d":[3,3,2,0],"a":3,"s":2,"o":0,"b":"CASE,OMNI","m":[6,9,0],"pv":26,"bv":1310,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanSteelViper","ClanWolf","StIvesCompact","StarLeague"],"w":["2x ER Medium Laser","1x Gauss Rifle"],"hs":"10 Clan Double"},{"n":"B","r":"Striker","d":[4,4,2,0],"a":3,"s":2,"o":0,"b":"CASE,OMNI","m":[6,9,0],"pv":30,"bv":1087,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanSteelViper","ClanWolf","StIvesCompact","StarLeague"],"w":["1x ER Medium Laser","1x ER Small Laser","1x Ultra AC/10","1x SRM 6"],"hs":"10 Clan Double"},{"n":"D","r":"Missile Boat","d":[3,3,3,0],"a":3,"s":2,"o":0,"b":"CASE,IF2,LRM2/2/2,OMNI,SNARC","m":[6,9,0],"pv":30,"bv":1142,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanSteelViper","ClanWolf","StIvesCompact","StarLeague"],"w":["2x LRM 15","1x LRM 5","1x Narc"],"hs":"10 Clan Double"},{"n":"Prime","r":"Sniper","d":[3,3,2,0],"a":3,"s":2,"o":0,"b":"CASE,FLK0*/0*/0*,OMNI","m":[6,9,0],"pv":26,"bv":1085,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanGhostBear","ClanHellsHorses","ClanJadeFalcon","ClanSteelViper","ClanWolf","StIvesCompact","StarLeague"],"w":["1x ER Large Laser","1x Small Pulse Laser","1x Streak SRM 4","1x LB 5-X AC"],"hs":"10 Clan Double"},{"n":"V","r":"Missile Boat","d":[1,1,0,0],"a":3,"s":2,"o":0,"b":"ARTAC-1,CASE,OMNI","m":[6,9,0],"pv":28,"bv":974,"e":"Late Succession War - LosTech","f":["ClanHellsHorses","ClanJadeFalcon","ClanWolf","StIvesCompact","StarLeague"],"w":["2x ER Small Laser","1x Arrow IV"],"hs":"10 Clan Double"}]},{"c":"Valkyrie","t":30,"tech":"IS","v":[{"n":"VLK-QA","r":"Missile Boat","d":[1,2,1,0],"a":3,"s":3,"o":0,"b":"IF1","m":[5,8,5],"pv":22,"bv":723,"e":"Early Succession War","f":["Davion","FedCom","FedSuns","Liao","Marian","StIvesCompact"],"w":["1x Medium Laser","1x LRM 10"],"hs":"11 Single"},{"n":"VLK-QF","r":"Missile Boat","d":[1,1,1,0],"a":3,"s":3,"o":0,"b":"IF1","m":[5,8,5],"pv":19,"bv":653,"e":"Late Succession War - LosTech","f":["Davion","FedCom","FedSuns","Liao","Mercenaries","StIvesCompact"],"w":["1x Flamer","1x LRM 10"],"hs":"11 Single"},{"n":"VLK-QD","r":"Missile Boat","d":[2,2,1,0],"a":4,"s":3,"o":0,"b":"CASE,IF1","m":[5,8,5],"pv":25,"bv":807,"e":"Late Succession War - Renaissance","f":["Davion","FedCom","FedSuns","Liao","StIvesCompact"],"w":["1x Medium Pulse Laser","1x LRM 10"],"hs":"10 Single"},{"n":"VLK-QD1","r":"Missile Boat","d":[2,2,2,0],"a":3,"s":1,"o":0,"b":"IF1","m":[5,8,5],"pv":22,"bv":878,"e":"Civil War","f":["Davion","FedSuns","Liao","StIvesCompact"],"w":["1x ER Medium Laser","1x LRM 15"],"hs":"10 IS Double"},{"n":"VLK-QD3","r":"Striker","d":[2,2,0,0],"a":3,"s":3,"o":0,"b":"CASE,IF0*,JMPW1","m":[7,11,6],"pv":30,"bv":882,"e":"Civil War","f":["Davion","FedSuns","Kurita","Liao","StIvesCompact"],"w":["2x ER Medium Laser","1x LRM 5"],"hs":"10 IS Double"}]},{"c":"Victor","t":80,"tech":"IS","v":[{"n":"VTR-9A","r":"Skirmisher","d":[3,3,0,0],"a":5,"s":6,"o":1,"b":"AC1/1/-","m":[4,6,4],"pv":31,"bv":1236,"e":"Age of War","f":["Canopus","Davion","FedSuns","Marian","StIvesCompact"],"w":["2x Medium Laser","1x AC/20","1x SRM 4","1x Machine Gun","2x Flamer"],"hs":"15 Single"},{"n":"VTR-9A1","r":"Skirmisher","d":[4,4,0,0],"a":5,"s":6,"o":0,"b":"AC2/2/-","m":[4,6,4],"pv":33,"bv":1302,"e":"Age of War","f":["Davion","FedSuns","Mercenaries"],"w":["2x Machine Gun","2x Medium Laser","1x AC/20","1x SRM 4"],"hs":"15 Single"},{"n":"VTR-9B","r":"Skirmisher","d":[4,4,0,0],"a":6,"s":6,"o":0,"b":"AC2/2/-","m":[4,6,4],"pv":36,"bv":1378,"e":"Age of War","f":["ClanCoyote","ClanIceHellion","Davion","FedSuns","Kurita","Liao","StIvesCompact"],"w":["2x Medium Laser","1x AC/20","1x SRM 4"],"hs":"15 Single"},{"n":"VTR-9B (Shoji)","r":"Skirmisher","d":[4,4,0,0],"a":8,"s":6,"o":0,"b":"AC1/1/-","m":[4,6,4],"pv":40,"bv":1531,"e":"Star League","f":["ComStar","Kurita","Mercenaries"],"w":["3x Medium Pulse Laser","1x AC/10","1x SRM 4"],"hs":"10 IS Double"},{"n":"VTR-9B (Kataga)","r":"Brawler","d":[5,5,2,0],"a":8,"s":4,"o":0,"b":"PRB,RCN","m":[4,6,4],"pv":46,"bv":1991,"e":"Star League","f":["ComStar","Mercenaries"],"w":["2x Large Pulse Laser","1x Gauss Rifle","2x Medium Laser"],"hs":"14 IS Double"}]},{"c":"Vindicator","t":45,"tech":"IS","v":[{"n":"VND-1R","r":"Brawler","d":[2,2,2,0],"a":5,"s":4,"o":0,"b":"IF0*","m":[4,6,4],"pv":27,"bv":1024,"e":"Early Succession War","f":["Canopus","FreeRasalhague","Mercenaries","StIvesCompact"],"w":["1x Small Laser","1x PPC","1x LRM 5","1x Medium Laser"],"hs":"16 Single"},{"n":"VND-1X","r":"Brawler","d":[2,2,2,0],"a":5,"s":4,"o":0,"b":"IF0*","m":[4,6,4],"pv":27,"bv":1008,"e":"Early Succession War","f":["Mercenaries"],"w":["2x Machine Gun","1x PPC","1x LRM 5","1x Medium Laser"],"hs":"15 Single"},{"n":"VND-1AA 'Avenging Angel'","r":"Skirmisher","d":[2,2,2,0],"a":2,"s":4,"o":0,"b":"IF0*","m":[5,8,5],"pv":23,"bv":966,"e":"Early Succession War","f":["LyranAlliance","Mercenaries","Steiner"],"w":["1x Small Laser","1x PPC","1x LRM 5","1x Medium Laser"],"hs":"16 Single"},{"n":"VND-1R (Vong)","r":"Brawler","d":[2,2,2,0],"a":5,"s":4,"o":0,"b":"IF0*","m":[4,6,4],"pv":27,"bv":1024,"e":"Late Succession War - Renaissance","f":["ComStar","Mercenaries"],"w":["1x Medium Laser","1x Small Laser","1x PPC","1x LRM 5"],"hs":"16 Single"},{"n":"VND-1SIC","r":"Brawler","d":[2,2,1,0],"a":5,"s":4,"o":0,"b":"IF1","m":[4,6,4],"pv":26,"bv":1020,"e":"Late Succession War - Renaissance","f":["Mercenaries"],"w":["1x Small Laser","1x Large Laser","1x LRM 10","1x Medium Laser"],"hs":"15 Single"}]},{"c":"Vulture","t":60,"tech":"C","v":[{"n":"A","r":"Skirmisher","d":[5,5,2,0],"a":5,"s":3,"o":2,"b":"CASE,FLK0*/0*/0*,OMNI,SRM3/3","m":[5,8,0],"pv":42,"bv":1923,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","Kurita","StIvesCompact","StarLeague"],"w":["1x LB 5-X AC","1x ER PPC","6x SRM 6"],"hs":"12 Clan Double"},{"n":"B","r":"Skirmisher","d":[4,4,2,0],"a":5,"s":3,"o":4,"b":"CASE,IF1,OMNI,OVL","m":[5,8,0],"pv":41,"bv":2284,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","Kurita","StIvesCompact","StarLeague"],"w":["2x ER Large Laser","3x Medium Pulse Laser","1x LRM 20","2x Streak SRM 6"],"hs":"12 Clan Double"},{"n":"C","r":"Sniper","d":[3,3,3,0],"a":5,"s":3,"o":0,"b":"CASE,OMNI","m":[5,8,0],"pv":33,"bv":1892,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","Kurita","StIvesCompact","StarLeague"],"w":["2x Gauss Rifle"],"hs":"12 Clan Double"},{"n":"Prime","r":"Missile Boat","d":[4,4,4,0],"a":5,"s":3,"o":2,"b":"CASE,IF2,LRM1/1/2,OMNI","m":[5,8,0],"pv":42,"bv":2351,"e":"Late Succession War - LosTech","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","Kurita","StIvesCompact","StarLeague"],"w":["2x Large Pulse Laser","2x Medium Pulse Laser","2x LRM 20"],"hs":"12 Clan Double"},{"n":"DD","r":"Brawler","d":[5,5,2,0],"a":5,"s":3,"o":0,"b":"CASE,FLK0*/0*/0*,IF1,OMNI","m":[5,8,0],"pv":41,"bv":1970,"e":"Clan Invasion","f":["ClanDiamondShark","ClanHellsHorses","ClanJadeFalcon","Kurita","StIvesCompact","StarLeague"],"w":["2x LB 2-X AC","3x Medium Pulse Laser","1x LRM 20","1x Streak SRM 6"],"hs":"12 Clan Double"}]},{"c":"Vulture Mk III","t":60,"tech":"C","v":[{"n":"A","r":"Skirmisher","d":[6,6,2,0],"a":6,"s":3,"o":0,"b":"CASE,OMNI,SRM2/2","m":[5,8,0],"pv":47,"bv":1880,"e":"Late Republic","f":["ComStar","Mercenaries"],"w":["2x Ultra AC/5","4x SRM 6","2x Medium Pulse Laser"],"hs":"14 Clan Double"},{"n":"B","r":"Missile Boat","d":[4,4,3,0],"a":6,"s":3,"o":2,"b":"CASE,IF2,LRM2/2/2,OMNI,OVL,JMPW1","m":[5,8,4],"pv":44,"bv":2572,"e":"Late Republic","f":["ComStar","Mercenaries"],"w":["2x ER Large Laser","2x LRM 20","2x ER Medium Laser"],"hs":"14 Clan Double"},{"n":"BLO","r":"Missile Boat","d":[5,5,4,0],"a":6,"s":3,"o":1,"b":"C3I,CASE,IF3,LRM2/2/3,MHQ2,OMNI","m":[5,8,0],"pv":53,"bv":2397,"e":"Dark Age","f":["ComStar","Mercenaries"],"w":["3x ER Medium Laser","1x ER Small Laser","1x Light PPC","4x LRM 15"],"hs":"15 Clan Double"},{"n":"C","r":"Skirmisher","d":[7,6,0,0],"a":6,"s":3,"o":2,"b":"CASE,OMNI","m":[5,8,0],"pv":47,"bv":2299,"e":"Late Republic","f":["ComStar","Mercenaries"],"w":["4x Micro Pulse Laser","8x Streak SRM 6"],"hs":"12 Clan Double"},{"n":"D","r":"Skirmisher","d":[6,6,4,0],"a":6,"s":3,"o":0,"b":"CASE,OMNI","m":[5,8,0],"pv":49,"bv":2421,"e":"Late Republic","f":["ComStar","Mercenaries"],"w":["2x Medium Pulse Laser","2x Rotary AC/5"],"hs":"12 Clan Double"}]},{"c":"Vulture Mk IV","t":60,"tech":"C","v":[{"n":"A","r":"Sniper","d":[5,5,4,0],"a":8,"s":3,"o":0,"b":"CASE,CR,IF1,LRM1/1/1,OMNI","m":[5,8,0],"pv":51,"bv":2177,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["1x Ultra AC/10","1x Large Pulse Laser","4x LRM 5","2x ER Small Laser"],"hs":"12 Clan Double"},{"n":"B","r":"Brawler","d":[5,5,4,0],"a":8,"s":3,"o":1,"b":"CASE,CR,OMNI","m":[5,8,0],"pv":51,"bv":2649,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["1x Medium Pulse Laser","1x ER PPC","2x Streak LRM 15","2x ER Small Laser"],"hs":"12 Clan Double"},{"n":"C","r":"Brawler","d":[5,5,2,0],"a":8,"s":3,"o":0,"b":"CASE,CR,OMNI","m":[5,8,0],"pv":48,"bv":2584,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["1x Gauss Rifle","1x Improved Heavy Large Laser","2x ER Medium Laser"],"hs":"13 Clan Double"},{"n":"D","r":"Brawler","d":[9,6,2,0],"a":8,"s":3,"o":0,"b":"CASE,CR,OMNI","m":[5,8,0],"pv":55,"bv":2346,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["2x Improved Heavy Medium Laser","2x ATM 12","2x Micro Pulse Laser"],"hs":"14 Clan Double"},{"n":"Prime","r":"Brawler","d":[4,4,2,0],"a":8,"s":3,"o":2,"b":"CASE,CR,FLK0*/0*/0*,OMNI,SRM2/2","m":[5,8,0],"pv":46,"bv":2110,"e":"Dark Age","f":["Liao","StIvesCompact"],"w":["1x LB 5-X AC","1x ER PPC","4x SRM 6","2x ER Small Pulse Laser"],"hs":"12 Clan Double"}]},{"c":"Warhammer","t":70,"tech":"IS","v":[{"n":"WHM-6R","r":"Brawler","d":[3,3,2,0],"a":5,"s":6,"o":1,"b":"","m":[4,6,0],"pv":32,"bv":1299,"e":"Age of War","f":["Liao","StIvesCompact"],"w":["2x PPC","2x Medium Laser","2x Small Laser","2x Machine Gun","1x SRM 6"],"hs":"18 Single"},{"n":"WHM-6Rb","r":"Brawler","d":[5,4,2,0],"a":6,"s":6,"o":0,"b":"","m":[4,6,0],"pv":38,"bv":1431,"e":"Star League","f":["Davion","FedSuns","Marik","StIvesCompact"],"w":["2x PPC","2x Medium Laser","2x Small Laser","2x Machine Gun","1x SRM 6"],"hs":"17 IS Double"},{"n":"WHM-6Rk","r":"Skirmisher","d":[5,4,2,0],"a":7,"s":3,"o":0,"b":"","m":[5,8,0],"pv":42,"bv":1621,"e":"Star League","f":["Kurita","Mercenaries"],"w":["2x PPC","2x Medium Laser","2x Small Laser","2x Machine Gun","1x SRM 6"],"hs":"15 IS Double"},{"n":"WHM-7A","r":"Brawler","d":[4,4,2,0],"a":7,"s":6,"o":1,"b":"CASE","m":[4,6,0],"pv":40,"bv":1679,"e":"Star League","f":["ClanGoliathScorpion","Mercenaries","StIvesCompact"],"w":["2x ER PPC","4x Medium Laser","2x Small Pulse Laser","1x SRM 6"],"hs":"16 IS Double"},{"n":"C","r":"Brawler","d":[4,4,3,0],"a":5,"s":6,"o":2,"b":"","m":[4,6,0],"pv":37,"bv":1728,"e":"Early Succession War","f":["ClanBloodSpirit","ClanCoyote","ClanFireMandrill","ClanGoliathScorpion","ClanJadeFalcon","ClanWolf","Davion","FedCom","FedSuns","Kurita"],"w":["2x Large Pulse Laser","2x ER Medium Laser","2x ER Small Laser","2x Machine Gun","1x Streak SRM 6"],"hs":"20 Single"}]},{"c":"Warhammer IIC","t":80,"tech":"C","v":[{"n":"2","r":"Missile Boat","d":[6,6,5,0],"a":8,"s":6,"o":0,"b":"CASE,IF2,LRM2/2/2","m":[4,6,0],"pv":52,"bv":2482,"e":"Late Succession War - LosTech","f":["Davion","FedCom","FedSuns","Kurita","Liao","LyranAlliance","Marik","StIvesCompact","Steiner"],"w":["2x ER PPC","2x LRM 15","1x SRM 6"],"hs":"20 Clan Double"},{"n":"3","r":"Brawler","d":[7,7,0,0],"a":8,"s":6,"o":1,"b":"ENE","m":[4,6,0],"pv":49,"bv":2382,"e":"Clan Invasion","f":["ClanBloodSpirit","ClanCoyote","ClanDiamondShark","ClanFireMandrill","ClanGoliathScorpion","ClanIceHellion","ClanStarAdder","ClanSteelViper","Kurita","Marik"],"w":["2x Heavy Large Laser","5x Medium Pulse Laser"],"hs":"22 Clan Double"},{"n":"4","r":"Brawler","d":[7,6,4,0],"a":8,"s":6,"o":0,"b":"CASE","m":[4,6,0],"pv":50,"bv":2386,"e":"Civil War","f":["ClanCoyote","ClanDiamondShark","ClanGhostBear","ClanHellsHorses","ClanNovacat","Davion","FedSuns","Kurita","Marik","StarLeague"],"w":["2x ER PPC","2x ATM 6","1x ER Small Laser"],"hs":"20 Clan Double"},{"n":"5","r":"Brawler","d":[6,6,3,0],"a":7,"s":6,"o":1,"b":"CASE,FLK2/2/2","m":[4,6,0],"pv":47,"bv":2185,"e":"Jihad","f":["ClanDiamondShark","Liao","StIvesCompact"],"w":["2x HAG/20","4x Heavy Medium Laser","1x Streak SRM 4"],"hs":"14 Clan Double"},{"n":"6","r":"Sniper","d":[5,5,5,0],"a":8,"s":6,"o":1,"b":"CASE,FLK2/2/2","m":[4,6,0],"pv":48,"bv":2661,"e":"Jihad","f":["ClanGhostBear","ClanSteelViper"],"w":["2x ER PPC","1x HAG/30","1x ER Small Laser"],"hs":"15 Clan Double"}]},{"c":"Wasp","t":20,"tech":"IS","v":[{"n":"WSP-1","r":"Scout","d":[1,1,0,0],"a":1,"s":2,"o":0,"b":"ENE","m":[5,8,5],"pv":11,"bv":314,"e":"Age of War","f":["FreeRasalhague","Marik","Mercenaries"],"w":["1x Medium Laser"],"hs":"10 Single"},{"n":"WSP-1A","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"","m":[6,9,6],"pv":14,"bv":384,"e":"Age of War","f":["Liao","StIvesCompact"],"w":["1x SRM 2","1x Medium Laser"],"hs":"10 Single"},{"n":"WSP-1L","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"","m":[6,9,6],"pv":14,"bv":335,"e":"Early Succession War","f":["Mercenaries"],"w":["1x SRM 4"],"hs":"10 Single"},{"n":"WSP-1K","r":"Scout","d":[1,1,0,0],"a":2,"s":2,"o":0,"b":"","m":[6,9,6],"pv":14,"bv":376,"e":"Early Succession War","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["1x Medium Laser","1x Machine Gun"],"hs":"10 Single"},{"n":"WSP-1D","r":"Scout","d":[2,1,0,0],"a":2,"s":2,"o":0,"b":"ENE","m":[6,9,6],"pv":15,"bv":403,"e":"Early Succession War","f":["Davion","FedSuns","Mercenaries"],"w":["1x Flamer","1x Medium Laser","2x Small Laser"],"hs":"10 Single"}]},{"c":"Whitworth","t":40,"tech":"IS","v":[{"n":"WTH-1S","r":"Skirmisher","d":[3,3,0,0],"a":4,"s":3,"o":1,"b":"SRM1/1","m":[4,6,4],"pv":25,"bv":917,"e":"Star League","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["3x Medium Laser","2x SRM 6"],"hs":"14 Single"},{"n":"WTH-1","r":"Missile Boat","d":[2,2,2,0],"a":4,"s":3,"o":1,"b":"IF1","m":[4,6,4],"pv":25,"bv":982,"e":"Star League","f":["FreeRasalhague","Kurita","Liao","Mercenaries","Outworlds","StIvesCompact","WordOfBlake"],"w":["3x Medium Laser","2x LRM 10"],"hs":"10 Single"},{"n":"WTH-0","r":"Skirmisher","d":[3,3,0,0],"a":4,"s":3,"o":0,"b":"SRM1/1","m":[4,6,4],"pv":24,"bv":863,"e":"Star League","f":["Mercenaries"],"w":["1x Flamer","2x Medium Laser","2x SRM 6"],"hs":"14 Single"},{"n":"WTH-2","r":"Missile Boat","d":[2,2,2,0],"a":4,"s":3,"o":1,"b":"IF1","m":[4,6,4],"pv":25,"bv":936,"e":"Clan Invasion","f":["Canopus","Davion","FedSuns","Kurita","Outworlds","StIvesCompact"],"w":["2x LRM 10","1x Medium Laser"],"hs":"10 Single"},{"n":"WTH-1H","r":"Juggernaut","d":[3,3,1,0],"a":4,"s":3,"o":0,"b":"","m":[4,6,4],"pv":25,"bv":993,"e":"Civil War","f":["Canopus","Marian","Mercenaries"],"w":["3x Medium Laser","1x SRM 6","8x Rocket Launcher 10"],"hs":"14 Single"}]},{"c":"Wolfhound","t":35,"tech":"IS","v":[{"n":"WLF-1","r":"Striker","d":[2,2,0,0],"a":4,"s":3,"o":1,"b":"ENE,REAR1/1/-","m":[6,9,0],"pv":24,"bv":949,"e":"Late Succession War - Renaissance","f":["Canopus","Davion","FedCom","FedSuns","FreeRasalhague","Liao","StIvesCompact"],"w":["1x Large Laser","4x Medium Laser"],"hs":"10 Single"},{"n":"WLF-1A","r":"Striker","d":[2,2,0,0],"a":4,"s":3,"o":1,"b":"ENE","m":[6,9,0],"pv":24,"bv":967,"e":"Late Succession War - Renaissance","f":["FedCom","Liao","Mercenaries"],"w":["1x Large Laser","3x Medium Laser"],"hs":"11 Single"},{"n":"WLF-1B","r":"Striker","d":[2,2,0,0],"a":4,"s":3,"o":1,"b":"ENE","m":[6,9,0],"pv":24,"bv":967,"e":"Late Succession War - Renaissance","f":["FedCom","Liao","Mercenaries"],"w":["1x Large Laser","4x Medium Laser"],"hs":"10 Single"},{"n":"WLF-2","r":"Striker","d":[3,3,1,0],"a":4,"s":3,"o":0,"b":"ENE,REAR1/1/-","m":[6,9,0],"pv":28,"bv":1061,"e":"Clan Invasion","f":["Davion","FedCom","FedSuns","Liao","LyranAlliance","StIvesCompact","StarLeague","Steiner"],"w":["1x ER Large Laser","4x Medium Laser"],"hs":"10 IS Double"},{"n":"WLF-1 (Allard)","r":"Striker","d":[4,4,2,0],"a":4,"s":2,"o":0,"b":"ENE,REAR1/1/-","m":[6,9,0],"pv":32,"bv":1941,"e":"Civil War","f":["ComStar","Liao","Mercenaries"],"w":["1x ER PPC","3x ER Medium Laser","1x ER Small Laser"],"hs":"12 Clan Double"}]},{"c":"Wolfhound IIC","t":35,"tech":"C","v":[{"n":"'Grinner'","r":"Striker","d":[4,4,1,0],"a":4,"s":2,"o":0,"b":"ECM,ENE,REAR1/1/-","m":[6,9,0],"pv":33,"bv":1579,"e":"Clan Invasion","f":["ClanWolf","ComStar","Mercenaries","StarLeague"],"w":["1x ER Large Laser","3x Medium Pulse Laser","1x ER Medium Laser"],"hs":"14 Clan Double"}]},{"c":"Wolverine","t":55,"tech":"IS","v":[{"n":"WVR-1R","r":"Skirmisher","d":[1,1,1,0],"a":5,"s":5,"o":0,"b":"","m":[4,6,4],"pv":23,"bv":885,"e":"Age of War","f":["Davion","FedSuns","Kurita","Marik","Mercenaries","StIvesCompact"],"w":["1x AC/5","1x Medium Laser"],"hs":"10 Single"},{"n":"WVR-3R","r":"Skirmisher","d":[2,2,1,0],"a":4,"s":5,"o":0,"b":"","m":[4,6,4],"pv":24,"bv":867,"e":"Age of War","f":["Davion","FedSuns","Mercenaries"],"w":["1x AC/5","1x SRM 6","1x Medium Laser"],"hs":"10 Single"},{"n":"WVR-6D","r":"Skirmisher","d":[2,2,0,0],"a":5,"s":5,"o":0,"b":"AC1/1/-","m":[5,8,5],"pv":29,"bv":1115,"e":"Star League","f":["Davion","FedSuns","Mercenaries"],"w":["1x AC/10","1x Medium Laser"],"hs":"11 Single"},{"n":"WVR-6R","r":"Skirmisher","d":[2,2,1,0],"a":5,"s":5,"o":0,"b":"","m":[5,8,5],"pv":30,"bv":1101,"e":"Star League","f":["Davion","FedSuns","Kurita","Liao","Marian","Marik","StIvesCompact"],"w":["1x AC/5","1x SRM 6","1x Medium Laser"],"hs":"12 Single"},{"n":"WVR-6K","r":"Skirmisher","d":[3,3,0,0],"a":6,"s":5,"o":0,"b":"","m":[5,8,0],"pv":35,"bv":1248,"e":"Star League","f":["Kurita","LyranAlliance","Mercenaries","Steiner"],"w":["1x Large Laser","2x Medium Laser","1x Small Laser","1x SRM 6"],"hs":"14 Single"}]},{"c":"Wolverine II","t":55,"tech":"IS","v":[{"n":"WVR-7H","r":"Skirmisher","d":[3,3,1,0],"a":5,"s":5,"o":0,"b":"CASE","m":[5,8,5],"pv":34,"bv":1301,"e":"Star League","f":["ClanSteelViper","ClanWolf","ClanWolverine","Davion","FedSuns","Kurita","Marik","Mercenaries","StIvesCompact"],"w":["1x Ultra AC/5","1x SRM 6","1x Medium Pulse Laser"],"hs":"10 IS Double"}]},{"c":"Wyvern","t":45,"tech":"IS","v":[{"n":"WVE-5N","r":"Brawler","d":[2,2,1,0],"a":5,"s":4,"o":1,"b":"CASE,IF1","m":[4,6,4],"pv":27,"bv":1089,"e":"Star League","f":["ClanBloodSpirit","ClanCoyote","ClanFireMandrill","Davion","FedSuns","Kurita","Liao","StIvesCompact"],"w":["1x Large Laser","2x Small Laser","1x SRM 6","1x LRM 10"],"hs":"12 Single"},{"n":"WVE-5Nb","r":"Missile Boat","d":[2,2,1,0],"a":5,"s":2,"o":1,"b":"CASE,IF1","m":[4,6,4],"pv":25,"bv":1006,"e":"Star League","f":["Kurita","Mercenaries"],"w":["1x Large Pulse Laser","1x Medium Laser","1x Small Laser","1x SRM 6","1x LRM 10"],"hs":"13 Single"},{"n":"WVE-5UX","r":"Brawler","d":[3,3,1,0],"a":5,"s":4,"o":0,"b":"CASE,JMPW1,MHQ1,SRM2/2","m":[4,6,4],"pv":34,"bv":1273,"e":"Star League","f":["Mercenaries"],"w":["1x ER Large Laser","2x SRM 6","2x Vehicular Grenade Launcher"],"hs":"10 IS Double"},{"n":"WVE-6N","r":"Skirmisher","d":[2,2,1,0],"a":5,"s":4,"o":1,"b":"IF1","m":[4,6,4],"pv":27,"bv":1005,"e":"Early Succession War","f":["Davion","FedSuns","Kurita","Liao","Mercenaries","StIvesCompact"],"w":["1x Large Laser","2x Small Laser","1x SRM 6","1x LRM 10"],"hs":"12 Single"},{"n":"WVE-9N","r":"Brawler","d":[3,3,1,0],"a":4,"s":4,"o":1,"b":"CASE,IF1","m":[4,6,4],"pv":28,"bv":1067,"e":"Clan Invasion","f":["Mercenaries"],"w":["1x Large Pulse Laser","2x Medium Pulse Laser","1x Streak SRM 2","1x LRM 10"],"hs":"10 IS Double"}]},{"c":"Wyvern IIC","t":45,"tech":"C","v":[{"n":"2","r":"Skirmisher","d":[4,3,1,0],"a":5,"s":4,"o":3,"b":"CASE","m":[4,6,4],"pv":31,"bv":1537,"e":"Jihad","f":["ClanWolf","Mercenaries"],"w":["2x Heavy Medium Laser","1x Heavy Large Laser","2x Heavy Small Laser","3x Light Machine Gun","1x Light Machine Gun Array","1x ATM 9","1x ER Flamer"],"hs":"12 Clan Double"}]},{"c":"Zeus","t":80,"tech":"IS","v":[{"n":"ZEU-5T","r":"Sniper","d":[3,4,3,0],"a":7,"s":6,"o":0,"b":"IF1,REAR1/1/-","m":[4,6,0],"pv":40,"bv":1729,"e":"Early Succession War","f":["Mercenaries"],"w":["1x ER PPC","1x LRM 15","1x ER Large Laser","2x Medium Laser"],"hs":"17 IS Double"},{"n":"ZEU-5S","r":"Sniper","d":[3,3,3,0],"a":6,"s":6,"o":0,"b":"IF1,REAR1/1/-","m":[4,6,0],"pv":36,"bv":1474,"e":"Early Succession War","f":["Mercenaries"],"w":["1x Ultra AC/5","1x LRM 15","1x ER Large Laser","2x Medium Laser"],"hs":"14 IS Double"},{"n":"ZEU-6S","r":"Sniper","d":[3,3,2,0],"a":6,"s":6,"o":0,"b":"IF1,REAR1/1/-","m":[4,6,0],"pv":35,"bv":1348,"e":"Early Succession War","f":["Canopus","Davion","FedSuns","Liao","LyranAlliance","Marian","StIvesCompact","Steiner"],"w":["1x AC/5","1x LRM 15","1x Large Laser","2x Medium Laser"],"hs":"17 Single"},{"n":"ZEU-6Y","r":"Sniper","d":[2,3,2,0],"a":6,"s":6,"o":0,"b":"IF1","m":[4,6,0],"pv":34,"bv":1323,"e":"Late Succession War - LosTech","f":["Mercenaries"],"w":["1x AC/5","1x LRM 10","1x Binary Laser (Blazer) Cannon"],"hs":"17 Single"},{"n":"ZEU-6A","r":"Brawler","d":[3,3,1,0],"a":6,"s":6,"o":2,"b":"REAR1/1/-,SRM1/1","m":[4,6,0],"pv":35,"bv":1405,"e":"Late Succession War - LosTech","f":["Davion","FedCom","FedSuns","Mercenaries"],"w":["1x PPC","3x SRM 6","1x Large Laser","2x Medium Laser"],"hs":"17 Single"}]}];

const RULES={
  classic:{name:'Classic BattleTech',
    full:['1–3 hex','4–9 hex','10–15 hex','16+ hex'],
    tick:['1–3','4–9','10–15','16+']},
  as:{name:'Alpha Strike',
    full:['0–6"','6–24"','24–42"','42–60"'],
    tick:['0–6"','6–24"','24–42"','42–60"']}
};
let RS='classic';
const BANDS=['Short','Medium','Long','Extreme'];
let BAND_HEX=RULES.classic.full;

let DB=[], force=[], turn=1, uidSeq=1;
/* The player's own lance. Unlike the OpFor, these are not given orders —
   they exist so the OpFor's advice can read real target data: actual TMM,
   armour state and tonnage, instead of guessing. This is what turns "go
   for the lowest TMM you can find" into "shoot the Firestarter, it is
   TMM 2 and already cored". */
let players=[];
/* Force-wide mission objectives. The OpFor shares these across the lance;
   each turn a unit rolls whether it is pulled toward one or fights the
   battle in front of it (the split-attention model), so the whole force
   never robotically beelines the same marker. */
let objectives=[];   // {id,type,name,reachable}
let objSeq=1;
const OBJ_TYPES={
  destroy:{label:'Destroy a structure or position',verb:'movement',
    short:'the objective',noun:'the objective'},
  vip:{label:'Hunt a specific enemy',verb:'both',
    short:'the marked enemy',noun:'the marked enemy'},
  hold:{label:'Reach and hold a location',verb:'movement',
    short:'the position',noun:'the position'},
  recon:{label:'Recon or scan, then withdraw',verb:'movement',
    short:'the scan site',noun:'the scan site'}
};
const activeObjectives=()=>objectives.filter(o=>o.reachable!==false);
/* Safe lookup: an objective type that isn't a real key (constructor,
   __proto__, a malformed import) falls back to destroy rather than
   returning something off the prototype chain. */
const objType=ty=>Object.prototype.hasOwnProperty.call(OBJ_TYPES,ty)?OBJ_TYPES[ty]:OBJ_TYPES.destroy;
/* Whether this unit acts on an objective this turn. With objectives live,
   each unit has an even chance of being pulled to one versus taking a
   normal combat order, so engagement cycles naturally across turns. The
   fixed roll keeps it stable when the order refreshes on a state change. */
function objectiveFor(u,fixedRoll){
  const act=activeObjectives();
  if(!act.length) return null;
  const r=Number.isFinite(fixedRoll)?fixedRoll:(d6()+d6());
  // 2d6 of 7+ pulls a unit toward the mission, which is 21 in 36, so about 58%.
  // Below that it fights whatever is in front of it. Note this is the same roll
  // that sets the pilot's nerve, so mission-runners skew bold by construction.
  if(r<7) return null;
  return act[(r+ (u.uid||0)) % act.length];
}
let genW='Mixed', genN=4;

const FNAME={FedSuns:'Federated Suns (Davion)',Davion:'Federated Suns (Davion)',
 Kurita:'Draconis Combine (Kurita)',Liao:'Capellan Confederation (Liao)',
 Marik:'Free Worlds League (Marik)',Steiner:'Lyran Commonwealth / Alliance (Steiner)',
 LyranAlliance:'Lyran Commonwealth / Alliance (Steiner)',FedCom:'Federated Commonwealth',
 ComStar:'ComStar',WordOfBlake:'Word of Blake',Mercenaries:'Mercenaries (any hired command)',
 StarLeague:'Star League (SLDF)',FreeRasalhague:'Free Rasalhague Republic',
 StIvesCompact:'St. Ives Compact',Canopus:'Magistracy of Canopus',Marian:'Marian Hegemony',
 Outworlds:'Outworlds Alliance',
 ClanHellsHorses:"Clan Hell's Horses",ClanNovacat:'Clan Nova Cat',
 ClanDiamondShark:'Clan Diamond Shark (Sea Fox)',ClanGoliathScorpion:'Clan Goliath Scorpion',
 ClanBloodSpirit:'Clan Blood Spirit',ClanFireMandrill:'Clan Fire Mandrill',
 ClanIceHellion:'Clan Ice Hellion',ClanJadeFalcon:'Clan Jade Falcon',
 ClanSmokeJaguar:'Clan Smoke Jaguar',ClanStarAdder:'Clan Star Adder',
 ClanSteelViper:'Clan Steel Viper',ClanGhostBear:'Clan Ghost Bear',
 ClanCoyote:'Clan Coyote',ClanWolf:'Clan Wolf',ClanWolverine:'Clan Wolverine'};
/* Some factions are tagged twice under a house name and a state name, on
   exactly the same variants. Show one entry, not two identical ones. */
const FACTION_DUPE={Davion:'FedSuns',LyranAlliance:'Steiner'};
const pretty=f=>FNAME[f]||f.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^Clan /,'Clan ');
/* Lance Builder exports Gunnery and Piloting. Lower is better.
   Green 5/6 · Regular 4/5 · Veteran 3/4 · Elite 2/3 */
function skillName(g){
  if(g==null) return '';
  if(g<=2) return 'Elite'; if(g<=3) return 'Veteran';
  if(g<=4) return 'Regular'; if(g<=5) return 'Green'; return 'Untested';
}
function skillMod(g){
  if(g==null) return 0;
  if(g<=2) return 2; if(g<=3) return 1;
  if(g<=4) return 0; if(g<=5) return -1; return -2;
}
const cls=t=> t<=35?'Light': t<=55?'Medium': t<=75?'Heavy':'Assault';
/* Alpha Strike TMM is not rolled or measured, it is a lookup on the unit's
   Move. Brackets per AlphaStrike Companion errata: over 34" is 5, over 18"
   is 4, over 12" is 3, over 8" is 2, over 4" is 1, anything less is 0.
   Jumping adds 1 on the turn it jumps; a shutdown unit is immobile at -4. */
const tmmFor=inches=> inches>34?5 : inches>18?4 : inches>12?3 : inches>8?2 : inches>4?1 : 0;
function asMoveIn(v){ return Math.max((v.m[0]||0)*2, 0); }
function asJumpIn(v){ return (v.m[2]||0)*2; }
function tmmLabel(u){
  if(RS==='as' && u.heat>=4) return '-4 (shutdown, immobile)';
  const t=tmmOf(u.v);
  // only call out the jump value when it actually differs
  return (t.jump!=null && t.jump!==t.ground) ? `${t.ground} (${t.jump} jumping)` : `${t.ground}`;
}
function tmmOf(v){
  const g=tmmFor(asMoveIn(v));
  const j=asJumpIn(v)>0 ? tmmFor(asJumpIn(v))+1 : null;
  return {ground:g, jump:j};
}
/* Movement, in the units the player is actually using. Classic counts
   movement points; Alpha Strike works in inches, at twice the walk MP. */
function moveStr(v){
  const [w,r,j]=v.m||[0,0,0];
  if(RS==='as'){
    const base=w*2;
    return base ? `${base}"${j?` / ${j*2}"j`:''}` : '';
  }
  return w ? `${w}/${r}${j?'/'+j:''}` : '';
}
/* Pilot and background text arrives from imported CSV and from the #force=
   URL, both of which are outside our control. Anything from those sources
   must be escaped before it goes anywhere near innerHTML. */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Your catalogue files Clan OmniMechs under Inner Sphere reporting names.
   Players know them by both, so resolve either and label with both. */
const ALIAS={'timber wolf':'Mad Cat','mad dog':'Vulture','summoner':'Thor','hellbringer':'Loki',
 'dire wolf':'Daishi','warhawk':'Masakari','adder':'Puma','kit fox':'Uller','nova':'Black Hawk',
 'stormcrow':'Ryoken','ice ferret':'Fenris','mist lynx':'Koshi','fire moth':'Dasher',
 'executioner':'Gladiator','gargoyle':"Man O' War",'arctic cheetah':'Hankyu',
 'ebon jaguar':'Cauldron-Born','vapor eagle':'Goshawk','huntsman':'Nobori-nin'};
const CLANNAME={};
for(const [k,v] of Object.entries(ALIAS)) CLANNAME[v.toLowerCase()]=k.replace(/\b\w/g,m=>m.toUpperCase());
const dualName=c=>{const alt=CLANNAME[c.c.toLowerCase()];return alt?`${c.c} (${alt})`:c.c;};

function chassisByName(name){
  const s=(name||'').trim().toLowerCase(); if(!s) return null;
  const al=ALIAS[s];
  if(al){const c=DB.find(x=>x.c.toLowerCase()===al.toLowerCase()); if(c) return c;}
  return DB.find(x=>x.c.toLowerCase()===s)||DB.find(x=>x.c.toLowerCase().startsWith(s))||null;
}
/* Longest-match split, so "Mad Cat Mk II Prime" beats "Mad Cat". */
function splitName(str){
  const s=String(str||'').trim(), low=s.toLowerCase();
  let best=null,len=0;
  const test=(label,c)=>{const L=label.toLowerCase();
    if((low===L||low.startsWith(L+' '))&&L.length>len){best=c;len=L.length;}};
  for(const c of DB) test(c.c,c);
  for(const [al,real] of Object.entries(ALIAS)){
    const c=DB.find(x=>x.c.toLowerCase()===real.toLowerCase());
    if(c) test(al,c);
  }
  return best?{c:best,variant:s.slice(len).trim()}:null;
}
function resolveUnit(chassisName,variantName){
  const c=chassisByName(chassisName); if(!c) return null;
  const vn=(variantName||'').trim().toLowerCase();
  let v=null;
  if(vn){
    const cn=(chassisName||'').trim().toLowerCase();
    /* Vehicle variants are stored under their full Master Unit List name, e.g.
       "Manticore Heavy Tank (LB-X)", while 'Mech variants are stored bare, e.g.
       "AS7-D". A caller splitting a full name yields "(LB-X)", which matched
       neither and fell through to c.v[0] — silently returning the WRONG
       variant rather than failing. Try both spellings. */
    const full=(cn+' '+vn).trim();
    v = c.v.find(x=>x.n.toLowerCase()===vn)
     || c.v.find(x=>x.n.toLowerCase()===full)
     || c.v.find(x=>x.n.toLowerCase().startsWith(vn))
     || c.v.find(x=>x.n.toLowerCase().startsWith(full));
  }
  return [c,v||c.v[0],!!v];
}


const d6=()=>1+Math.floor(Math.random()*6);
/* Reads a banded ability value, e.g. HT1/1/1 or IF2. Returns the value for
   the given range band, treating "-" as none. Extreme falls back to long. */
function abilVal(u,code,band){
  const m=new RegExp('(^|,)\\s*'+code+'([0-9\\-\\*\\/]+)','i').exec(u.v.b||'');
  if(!m) return 0;
  const parts=m[2].split('/');
  const raw=parts[Math.min(band,parts.length-1)];
  if(raw==='-'||raw===''||raw==='*') return 0;
  const n=parseInt(raw,10);
  return Number.isFinite(n)?n:0;
}
const has=(u,a)=>new RegExp('(^|,)'+a+'\\d*','i').test(u.v.b||'');

/* ---- Classic range model -------------------------------------------------
   Alpha Strike compresses a loadout into four numbers, which throws away
   minimum range and each weapon's own brackets. Classic gets its range
   preference from the real weapon list instead: expected damage per band at
   gunnery 4, averaged across the hexes in that band, then weighted by role
   doctrine. Weapon stats come from the Total Warfare tables. ------------ */
/* Stats below are taken from the Weapons and Equipment Tables in
   Total Warfare (Inner Sphere p309, Clan p310): [minimum, short,
   medium, long, damage]. Damage written as [a,b,c] varies by
   bracket. Rapid-fire weapons are folded to their full rate of fire. */
const W = [
  [/^Heavy Medium Laser$/i, null, [0,3,6,9,10]],
  [/^Medium Pulse Laser$/i, [0,2,4,6,6], [0,4,8,12,7]],
  [/^Rocket Launcher 10$/i, [0,5,11,18,10], null],
  [/^Rocket Launcher 15$/i, [0,4,9,15,15], null],
  [/^Rocket Launcher 20$/i, [0,3,7,12,20], null],
  [/^Heavy Gauss Rifle$/i, [4,6,13,20,[25,20,10]], null],
  [/^Heavy Large Laser$/i, null, [0,5,10,15,16]],
  [/^Heavy Small Laser$/i, null, [0,1,2,3,6]],
  [/^Large Pulse Laser$/i, [0,3,7,10,9], [0,6,14,20,10]],
  [/^Light Gauss Rifle$/i, [3,8,17,25,8], null],
  [/^Light Machine Gun$/i, [0,2,4,6,1], [0,2,4,6,1]],
  [/^Micro Pulse Laser$/i, null, [0,1,2,3,3]],
  [/^Small Pulse Laser$/i, [0,1,2,3,3], [0,2,4,6,3]],
  [/^ER Medium Laser$/i, [0,4,8,12,5], [0,5,10,15,7]],
  [/^AP Gauss Rifle$/i, null, [0,3,6,9,3]],
  [/^ER Large Laser$/i, [0,7,14,19,8], [0,8,15,25,10]],
  [/^ER Micro Laser$/i, null, [0,1,2,4,2]],
  [/^ER Small Laser$/i, [0,2,4,5,3], [0,2,4,6,5]],
  [/^Snub\-Nose PPC$/i, [0,9,13,15,[10,8,5]], null],
  [/^Medium Laser$/i, [0,3,6,9,5], null],
  [/^Streak SRM 2$/i, [0,3,6,9,4], [0,4,8,12,4]],
  [/^Streak SRM 4$/i, [0,3,6,9,8], [0,4,8,12,8]],
  [/^Streak SRM 6$/i, [0,3,6,9,12], [0,4,8,12,12]],
  [/^Gauss Rifle$/i, [2,7,15,22,15], [2,7,15,22,15]],
  [/^Large Laser$/i, [0,5,10,15,8], null],
  [/^Machine Gun$/i, [0,1,2,3,2], [0,1,2,3,2]],
  [/^Rotary AC\/2$/i, [0,6,12,18,12], null],
  [/^Rotary AC\/5$/i, [0,5,10,15,30], null],
  [/^Small Laser$/i, [0,1,2,3,3], null],
  [/^Ultra AC\/10$/i, [0,6,12,18,20], [0,6,12,18,20]],
  [/^Ultra AC\/20$/i, [0,3,7,10,40], [0,4,8,12,40]],
  [/^LB 10\-X AC$/i, [0,6,12,18,10], [0,6,12,18,10]],
  [/^LB 20\-X AC$/i, [0,4,8,12,20], [0,4,8,12,20]],
  [/^Light AC\/2$/i, [0,6,12,18,2], null],
  [/^Light AC\/5$/i, [0,5,10,15,5], null],
  [/^Ultra AC\/2$/i, [3,8,17,25,4], [2,9,18,27,4]],
  [/^Ultra AC\/5$/i, [2,6,13,20,10], [0,7,14,21,10]],
  [/^Heavy PPC$/i, [3,6,12,18,15], null],
  [/^LB 2\-X AC$/i, [4,9,18,27,2], [4,10,20,30,2]],
  [/^LB 5\-X AC$/i, [3,7,14,21,5], [3,8,15,24,5]],
  [/^Light PPC$/i, [3,6,12,18,5], null],
  [/^ATM 12$/i, null, [4,5,10,15,24]],
  [/^ER PPC$/i, [0,7,14,23,10], [0,7,14,23,15]],
  [/^Flamer$/i, [0,1,2,3,2], [0,1,2,3,2]],
  [/^HAG 20$/i, null, [2,8,16,24,20]],
  [/^HAG 30$/i, null, [2,8,16,24,30]],
  [/^HAG 40$/i, null, [2,8,16,24,40]],
  [/^LRM 10$/i, [6,7,14,21,10], [0,7,14,21,10]],
  [/^LRM 15$/i, [6,7,14,21,15], [0,7,14,21,15]],
  [/^LRM 20$/i, [6,7,14,21,20], [0,7,14,21,20]],
  [/^MRM 10$/i, [0,3,8,15,10], null],
  [/^MRM 20$/i, [0,3,8,15,20], null],
  [/^MRM 30$/i, [0,3,8,15,30], null],
  [/^MRM 40$/i, [0,3,8,15,40], null],
  [/^AC\/10$/i, [0,5,10,15,10], null],
  [/^AC\/20$/i, [0,3,6,9,20], null],
  [/^ATM 3$/i, null, [4,5,10,15,6]],
  [/^ATM 6$/i, null, [4,5,10,15,12]],
  [/^ATM 9$/i, null, [4,5,10,15,18]],
  [/^LRM 5$/i, [6,7,14,21,5], [0,7,14,21,5]],
  [/^SRM 2$/i, [0,3,6,9,4], [0,3,6,9,4]],
  [/^SRM 4$/i, [0,3,6,9,8], [0,3,6,9,8]],
  [/^SRM 6$/i, [0,3,6,9,12], [0,3,6,9,12]],
  [/^AC\/2$/i, [4,8,16,24,2], null],
  [/^AC\/5$/i, [3,6,12,18,5], null],
  [/^PPC$/i, [3,6,12,18,10], null],
  /* Book rows the table parser skipped (footnoted or wrapped): */
  [/^Plasma Rifle$/i, [0,5,10,15,10], null],
  [/^Plasma Cannon$/i, null, [0,6,12,18,0]],
  [/^Heavy Machine Gun$/i, [0,1,2,2,3], [0,1,2,2,3]],
  [/^MML 3$/i, [6,7,14,21,3], null],
  [/^MML 5$/i, [6,7,14,21,5], null],
  [/^MML 7$/i, [6,7,14,21,7], null],
  [/^MML 9$/i, [6,7,14,21,9], null],
  /* Not in Total Warfare. Taken from the Tactical Operations advanced
     weapons tables, except the Re-engineered lasers, which post-date it
     and are still unverified. */
  [/^ER Flamer$/i, [0,2,4,6,2], [0,2,4,6,2]],
  [/^Improved Heavy Gauss Rifle$/i, [3,6,12,19,22], null],
  [/^Binary Laser \(Blazer\) Cannon$/i, [0,5,10,15,12], null],
  [/^Bombast Laser$/i, [0,5,10,15,12], null],
  [/^Large Chemical Laser$/i, [0,5,10,15,8], [0,5,10,15,8]],
  [/^Medium Chemical Laser$/i, [0,3,6,9,5], [0,3,6,9,5]],
  [/^Small Chemical Laser$/i, [0,1,2,3,3], [0,1,2,3,3]],
  [/^Enhanced LRM 5$/i, [3,7,14,21,5], null],
  [/^Enhanced LRM 10$/i, [3,7,14,21,10], null],
  [/^Enhanced LRM 15$/i, [3,7,14,21,15], null],
  [/^Enhanced LRM 20$/i, [3,7,14,21,20], null],
  [/^Extended LRM 5$/i, [10,12,22,38,5], null],
  [/^Extended LRM 10$/i, [10,12,22,38,10], null],
  [/^Extended LRM 15$/i, [10,12,22,38,15], null],
  [/^Extended LRM 20$/i, [10,12,22,38,20], null],
  [/^'?.?Mech Mortar\/1$/i, [6,7,14,21,2], [6,7,14,21,2]],
  [/^'?.?Mech Mortar\/2$/i, [6,7,14,21,4], [6,7,14,21,4]],
  [/^'?.?Mech Mortar\/4$/i, [6,7,14,21,8], [6,7,14,21,8]],
  [/^'?.?Mech Mortar\/8$/i, [6,7,14,21,16], [6,7,14,21,16]],
  [/^BattleMech Taser$/i, [0,1,2,4,1], null],
  [/^Heavy Flamer$/i, [0,2,3,4,4], [0,2,3,4,4]],
  [/^ProtoMech AC\/(2|4|8)$/i, null, [0,5,10,15,4]],
  [/^Improved Heavy Medium Laser$/i, null, [0,3,6,9,10]],
  [/^Improved Heavy Large Laser$/i, null, [0,5,10,15,16]],
  [/^Improved Heavy Small Laser$/i, null, [0,1,2,3,6]],
  [/^Medium Re\-engineered Laser$/i, [0,3,6,9,6], null],
  [/^Large Re\-engineered Laser$/i, [0,5,10,15,9], null],
  [/^Small Re\-engineered Laser$/i, [0,1,2,3,4], null],
  [/^ER Medium Pulse Laser$/i, null, [0,5,9,14,7]],
  [/^ER Large Pulse Laser$/i, null, [0,7,15,23,10]],
  [/^ER Small Pulse Laser$/i, null, [0,2,4,6,5]],
  [/^Medium X\-Pulse Laser$/i, [0,3,6,9,6], null],
  [/^Large X\-Pulse Laser$/i, [0,5,10,15,9], null],
  [/^Silver Bullet Gauss$/i, [2,7,15,22,15], null],
  [/^Small X\-Pulse Laser$/i, [0,2,4,5,3], null],
  [/^Machine Gun Array$/i, [0,1,2,3,2], null],
  [/^Medium VSP Laser$/i, [0,2,5,9,[9,7,5]], null],
  [/^Large VSP Laser$/i, [0,4,8,15,[11,9,7]], null],
  [/^Small VSP Laser$/i, [0,2,4,6,[5,4,3]], null],
  [/^Thunderbolt 10$/i, [5,6,12,18,10], null],
  [/^Thunderbolt 15$/i, [5,6,12,18,15], null],
  [/^Thunderbolt 20$/i, [5,6,12,18,20], null],
  [/^Streak LRM 10$/i, null, [0,7,14,21,10]],
  [/^Streak LRM 15$/i, null, [0,7,14,21,15]],
  [/^Streak LRM 20$/i, null, [0,7,14,21,20]],
  [/^Thunderbolt 5$/i, [5,6,12,18,5], null],
  [/^Streak LRM 5$/i, null, [0,7,14,21,5]],
  [/^Magshot$/i, [0,3,6,9,2], null],
];
/* Not weapons: electronics, spotters, defensive gear. Excluded from damage. */
const NOTWEAPON=/TAG|Narc|C3|Anti-Missile|AMS|ECM|Probe|Computer|Guardian|Angel|Watchdog|Arrow IV|Long Tom|Sniper Artillery|Thumper|B-Pod|M-Pod|Coolant|Supercharger|TSEMP|Machine Gun Array|\bLRT\b|\bSRT\b|Torpedo/i;
function wStats(name,clan){
  /* Data names carry suffixes and spellings the book table does not:
     one-shot racks, prototype tags, HAG written with a slash. Strip those
     down to the base weapon, which shares the same ranges. */
  const n=String(name).trim()
    .replace(/\s*\((?:I-)?OS\)$/i,'')
    .replace(/\s*\(Vehicle\)$/i,'')
    .replace(/\s*\(CP\)$/i,'')
    .replace(/^Prototype\s+/i,'')
    .replace(/^Improved\s+(Autocannon|AC)/i,'$1')
    .replace(/^HAG\/(\d+)$/i,'HAG $1')
    // "Silver Bullet Gauss Rifle" -> "Silver Bullet Gauss"
    .replace(/^Silver Bullet Gauss Rifle$/i,'Silver Bullet Gauss')
    // mortars appear with a space or a slash
    .replace(/^('?.?Mech Mortar)\s+(\d+)$/i,'$1/$2')
    /* "Improved" prototypes share their production stats, apart from the
       Improved Heavy Gauss and Improved Heavy lasers, which are listed
       separately above and match before this rule is reached. */
    .replace(/^Improved (ATM|Large Laser|Medium Laser|Small Laser|LRM|SRM)/i,'$1');
  if(NOTWEAPON.test(n)) return null;
  name=n;
  for(const [re,is,cl] of W){ if(re.test(name)) return clan?(cl||is):(is||cl); }
  return undefined;
}
const P2=n=>{const t=[0,0,36,35,33,30,26,21,15,10,6,3,1];return n<=2?1:n>12?0:t[n]/36;};
const CBANDS=[[1,3],[4,9],[10,15],[16,21]];
const ROLE_W={
  'Missile Boat':[0.50,0.85,1.35,1.30],
  Sniper:        [0.75,1.00,1.15,1.00],
  Scout:         [0.80,1.00,1.15,1.10],
  Skirmisher:    [1.00,1.10,1.00,0.85],
  Striker:       [1.20,1.10,0.85,0.60],
  Ambusher:      [1.25,1.05,0.80,0.60],
  Brawler:       [1.30,1.10,0.75,0.50],
  Juggernaut:    [1.30,1.10,0.75,0.50]
};
function classicProfile(v,clan){
  if(v.__cp) return v.__cp;
  const list=v.w||[];
  let known=0,unknown=0;
  const at=dist=>{
    let total=0;
    for(const entry of list){
      const m=/^(\d+)x\s+(.+)$/.exec(entry);
      const n=m?+m[1]:1, name=m?m[2]:entry;
      const st=wStats(name,clan);
      if(st===null) continue;
      if(st===undefined){ unknown+=n; continue; }
      known+=n;
      const [min,s,md,l,d]=st;
      if(dist>l) continue;
      let mod = dist<=s?0 : dist<=md?2 : 4;
      if(min>0 && dist<min) mod += (min-dist+1);
      // Heavy Gauss and Snub-Nose PPC hit harder up close; the book gives
      // them a damage value per bracket rather than a single figure.
      const dv = Array.isArray(d) ? d[dist<=s?0:dist<=md?1:2] : d;
      total += n*dv*P2(4+mod);
    }
    return total;
  };
  const profile=CBANDS.map(([lo,hi])=>{
    let sum=0,n=0; for(let d=lo;d<=hi;d++){ sum+=at(d); n++; } return sum/n;
  });
  // If most of the loadout is unrecognised, this model is not trustworthy.
  const ok = (known+unknown)>0 ? (known/(known+unknown))>=0.6 : false;
  v.__cp={profile,ok};
  return v.__cp;
}
/* Alpha Strike keeps its own damage numbers, which are the official
   abstraction for that ruleset. Classic uses the weapon model above, and
   falls back to the Alpha Strike figures only when the loadout is too
   exotic to model. */
const CLASSIC_WEIGHT=[1, .85, .7, .55];
const MINRANGE=/\bPPC\b|\bLRM\b|Gauss|AC\/2|AC\/5|Arrow IV|Long Tom/i;
function minRangeShare(v){
  const w=v.w||[]; if(!w.length) return 0;
  let tot=0,min=0;
  for(const s of w){ const m=/^(\d+)x/.exec(s), n=m?+m[1]:1;
    tot+=n; if(MINRANGE.test(s)) min+=n; }
  return tot?min/tot:0;
}
function bandProfile(v,clan){
  if(RS!=='classic') return v.d;
  const cp=classicProfile(v,clan);
  return cp.ok ? cp.profile : v.d;
}
function preferredBand(v,clan){
  const melee=/(^|,)MEL/i.test(v.b||'');
  if(RS==='classic'){
    const cp=classicProfile(v,clan);
    if(cp.ok && Math.max(...cp.profile)>0){
      const w=ROLE_W[v.r]||ROLE_W.Skirmisher;
      const score=cp.profile.map((x,i)=>x*w[i]);
      let best=0; score.forEach((x,i)=>{ if(x>score[best]) best=i; });
      return best;
    }
    // fallback: Alpha Strike numbers, nudged for to-hit and minimum range
    const d=v.d; if(Math.max(...d)<=0) return 0;
    const shy=minRangeShare(v);
    const wf=d.map((x,i)=>x*CLASSIC_WEIGHT[i]*(i===0?(1-shy*0.5):1));
    const bf=Math.max(...wf);
    return wf.findIndex(x=>x===bf);
  }
  const d=v.d, max=Math.max(...d);
  if(max<=0) return 0;
  const idx=d.map((x,i)=>[x,i]).filter(p=>p[0]===max).map(p=>p[1]);
  if(idx.length===1) return idx[0];
  return melee ? idx[0] : idx[idx.length-1];
}
const AGGR={Juggernaut:2,Brawler:2,Striker:1,Skirmisher:0,Ambusher:0,Sniper:-1,'Missile Boat':-2,Scout:-2};
/* Pilot temperament, on top of role and the 2d6. Lets the same 'mech be
   played by a glory hunter or by someone who wants to go home. */
const PERSONA={
  reckless:{l:'Reckless',m:3},
  aggressive:{l:'Aggressive',m:2},
  balanced:{l:'Balanced',m:0},
  cautious:{l:'Cautious',m:-2},
  timid:{l:'Timid',m:-4}
};
const PERSONA_ROLL=['balanced','balanced','balanced','aggressive','aggressive','cautious','cautious','reckless','timid'];
const personaOf=u=>PERSONA[u.persona]||PERSONA.balanced;

const TARGETS={
  Sniper:['whatever you have got a clean line on, the biggest one you can see','the one already bleeding armour, finish what someone else started','whoever is easiest to hit, do not waste the shot'],
  'Missile Boat':['anything already lit up by TAG or Narc','the biggest target standing in the open','whoever is showing you a damaged side'],
  Brawler:['whoever is closest, their size does not matter','whoever is already hurting, close it out','anyone showing you their side or their back'],
  Juggernaut:['the biggest threat on the field, that is your job','the heaviest one in range','whoever is standing between you and the objective'],
  Skirmisher:['whoever is already damaged','anything cut off from its lance, make them pay for it','the fastest one out there, do not let it turn your flank'],
  Striker:['whoever is isolated, get them before help arrives','the lightest one in range','anyone showing you their back'],
  Scout:['stay quiet unless you are already in it, then take whoever is nearest','their scout or spotter, take their eyes away','whatever gets you clear next turn'],
  Ambusher:['whoever has not clocked you yet','whoever is already hurting','once you are seen, take the closest and make it count']
};

/* Clan warriors do not talk like Inner Sphere mercenaries. Rather than fork
   every order string, the base generator stays neutral and this pass re-voices
   the output for Clan units: formal register, no contractions, Clan vocabulary,
   and the zellbrigen reminder that actually changes how the turn is played. */
const CLAN_HEADLINE={
  'Sit tight, you are cooking':'Stand fast, your machine burns',
  'Get up, now':'Rise, warrior',
  'Pull out, you are done here':'Withdraw, this trial is ended',
  'Dig in and trade':'Hold this ground and trade fire',
  'Go, go, go':'Close and engage, do not falter',
  'Close your range':'Close to your killing range',
  'Open the range, now':'Open the range, fight at your strength',
  'Hold your ground':'Hold, you are well placed',
  'Go after the marked target':'The marked target is your trial',
  'Break off and scan':'Break off, the scan is the trial',
  'Push for the objective':'Take the objective',
  'Take and hold the ground':'Seize that ground and hold it',
};
const CLAN_WORDS=[
  [/\byou've\b/gi,'you have'],[/\byou're\b/gi,'you are'],[/\bdon't\b/gi,'do not'],
  [/\bcan't\b/gi,'cannot'],[/\bwon't\b/gi,'will not'],[/\bit's\b/gi,'it is'],
  [/\bthat's\b/gi,'that is'],[/\bthey're\b/gi,'they are'],[/\bthere's\b/gi,'there is'],
  [/\bhave got\b/g,'have'],[/\bhas got\b/g,'has'],
  [/\blance\b/g,'Star'],[/\bLance\b/g,'Star'],
  [/\bpilots\b/g,'warriors'],[/\bpilot\b/g,'warrior'],
  [/\bPilots\b/g,'Warriors'],[/\bPilot\b/g,'Warrior'],
];
function clanText(t){
  if(typeof t!=='string') return t;
  for(const [re,to] of CLAN_WORDS) t=t.replace(re,to);
  return t;
}
function clanVoice(o,u){
  if(!o) return o;
  if(CLAN_HEADLINE[o.headline]) o.headline=CLAN_HEADLINE[o.headline];
  o.headline=clanText(o.headline);
  o.why=clanText(o.why); o.fire=clanText(o.fire);
  o.target=clanText(o.target); o.want=clanText(o.want);
  o.steps=(o.steps||[]).map(clanText);
  o.notes=(o.notes||[]).map(clanText);
  o.alts=(o.alts||[]).map(clanText);
  /* Zellbrigen is not decoration. It changes target selection for the whole
     turn, so it goes last where the player will read it before rolling. */
  o.notes.push('Zellbrigen applies. Announce your target, engage one warrior at a time, '
    + 'and do not fire on an opponent another warrior has already engaged. '
    + 'If they fight dishonourably, the code is void and you may fire at will.');
  return o;
}

/* Vehicles are crewed, not piloted, and they fight differently enough that the
   order text has to change. What does NOT change is range banding and target
   selection, so this re-voices and re-advises the finished order rather than
   forking the generator. */
function vehicleVoice(o,u){
  if(!o) return o;
  /* Heat is meaningless on a vehicle: almost none carry heat sinks, so any
     heat advice is noise at best and misleading at worst. */
  o.notes=(o.notes||[]).filter(t=>!/heat|cook|hot weapons|shutdown/i.test(t));
  if(o.fire) o.fire=o.fire.replace(/\s*You have heat to spare\.?/i,'');
  o.steps=(o.steps||[]).map(t=>t
    .replace(/\bjump jets\b/gi,'throttle')
    .replace(/\bKick the throttle and drop into/gi,'Push hard and swing into')
    .replace(/\bJump it if the ground gets in your way\.?/gi,
             'Go around bad ground rather than through it.'));
  /* Motive damage has no 'Mech equivalent and changes how the crew should
     play the turn, so it goes on every vehicle order. */
  const mot=u.motive||'Vehicle';
  if(mot==='Hover'||mot==='WiGE')
    o.notes.push('Hover. Fast over clear ground, but water and rough terrain '
      + 'will stop you. A motive hit costs you the speed you rely on.');
  else if(mot==='VTOL')
    o.notes.push('VTOL. Stay above the fight and use your speed. You are '
      + 'fragile, and a motive hit brings you down.');
  else if(mot==='Wheeled')
    o.notes.push('Wheeled. Keep to open ground where you can; rough terrain '
      + 'slows you badly.');
  else
    o.notes.push('Tracked. Slower than the rest but you will cross ground '
      + 'they cannot.');
  o.notes.push('No heat to manage. Fire everything that reaches, every turn.');
  return o;
}

function generateOrder(u,fixedRoll){
  /* Vehicles carry no heat sinks and have no heat scale. Force it to zero here
     rather than filtering heat advice out afterwards: otherwise the high-heat
     override upstream replaces the whole order with heat management, and no
     amount of post-processing recovers the real order. */
  if(u && u.veh && u.heat) u.heat=0;
  const o=generateOrderBase(u,fixedRoll);
  if(u && u.veh) return vehicleVoice(o,u);
  return clanPilotOf(u) ? clanVoice(o,u) : o;
}

function generateOrderBase(u,fixedRoll){
  const v=u.v, cur=u.band, clan=(u.tech==='C');
  const pref=preferredBand(v,clan);
  const prof=bandProfile(v,clan);
  const dmgHere=prof[cur];
  /* A fixed roll lets the order refresh when heat or damage changes without
     silently re-rolling the pilot's nerve out from under the player. */
  const roll=Number.isFinite(fixedRoll)?fixedRoll:d6()+d6();
  let mod=(AGGR[v.r]??0);
  if(u.dmg==='hurt') mod-=1;
  if(u.dmg==='crippled') mod-=4;
  if(!u.enemyMoved) mod+=1;
  if(RS==='classic' ? u.heat>=13 : u.heat>=2) mod-=1;
  mod+=skillMod(u.gun);
  mod+=personaOf(u).m;
  if(u.flanked) mod-=1;
  const score=roll+mod;

  const o={roll,mod,score,pref,cur,steps:[],notes:[],want:'',headline:'',why:'',fire:'',target:'',alts:[]};

  /* The player shoots at this unit whatever it is doing, so the return-fire
     TMM belongs on every path, including the ones that bail out early. */
  const addReturnFire=(immobile)=>{
    if(RS!=='as') return;
    if(immobile){ o.notes.push('Shooting back at this one: it is immobile, so TMM -4. It is the easiest target on the board right now.'); return; }
    const t=tmmOf(v), jt=(t.jump!=null&&t.jump!==t.ground)?t.jump:null;
    o.notes.push(`Shooting back at this one: TMM ${t.ground}${jt!=null?`, or ${jt} if it jumps`:''}.`);
  };

  if(RS==='as' && u.heat>=4){
    o.headline='Sit tight, you are cooking';
    o.want='Offline';
    o.why='You are red-lined. The reactor is down, so nothing moves and nothing fires this turn.';
    o.steps=['Ride it out. No movement, no jump, no attack, and your ECM is dead until you come back online.',
      'They will know you are dead in the water. Expect everything they have to come your way, at −4 to hit you and no help from your speed.',
      'Heat drops to zero the moment the turn ends. You are back on your feet next turn, so it is one bad turn, not the whole fight.'];
    o.fire='Nothing. The reactor is down.';
    o.target='not applicable while shut down';
    addReturnFire(true);
    return o;
  }
  if(u.prone){
    o.headline='Get up, now';
    o.want='Prone';
    o.why='You are down. Everything else waits until you are back on your feet.';
    o.steps=['Make the piloting roll and get upright.','Face the largest group of enemy units while you do it, so your front armour takes the hits.','Do not try to move any further this turn.'];
    o.fire='If you make it up, snap a shot at whoever is nearest. Do not get greedy.';
    o.target='the nearest enemy';
    addReturnFire(false);
    return o;
  }
  if(u.dmg==='crippled'){
    o.headline='Pull out, you are done here';
    o.want='Disengage';
    o.why='You are crippled. Keep your guns hot on the way out, but you are not holding this ground any longer.';
    o.steps=['Head for the nearest friendly edge and do not look back.','Keep something solid between you and their heaviest gun.','The objective is not your problem anymore. Getting out is.'];
    o.fire = dmgHere<=0 ? 'Nothing of yours reaches from here. Just move.'
      : RS==='as' ? `Fire as you go. You have got ${dmgHere} damage in you at this range.`
      : 'Fire as you go. Roll whatever on your sheet still reaches, do not stop moving to line it up.';
    o.target='whoever is chasing you';
    addReturnFire(false);
    return o;
  }

  // Band index rises with distance: 0=short ... 3=extreme.
  // delta > 0 -> further out than you want. delta < 0 -> closer in than you want.
  const delta=cur-pref;
  const closeUp=(score>=10), backOff=(score<=4);
  const brawly=(v.r==='Brawler'||v.r==='Juggernaut');
  const canIndirect=has(u,'IF')&&cur>=2;
  const wantsContact=has(u,'MEL');
  let intent;
  if(delta>0)      intent = backOff ? 'hold' : 'close';
  else if(delta<0) intent = (brawly||closeUp) ? 'hold' : 'open';
  else             intent = 'hold';
  if(score>=12 && delta>=0) intent='charge';
  if(score<=2)  intent = delta<0 ? 'open' : 'hold';
  if(intent==='hold'&&dmgHere<=0&&!canIndirect)
    intent = delta>0 ? 'close' : (delta<0 ? 'open' : 'hold');
  if(intent==='close'&&cur===0) intent='charge';
  if(intent==='open' &&cur===3) intent='hold';
  let dest=pref;
  if(intent==='open'  && dest<=cur) dest=Math.min(3,cur+1);
  if(intent==='close' && dest>=cur) dest=Math.max(0,cur-1);
  if((intent==='open'||intent==='close') && dest===cur) intent='hold';

  const pb=BANDS[pref].toLowerCase(), cb=BANDS[cur].toLowerCase(), db=BANDS[dest].toLowerCase();
  const best=prof[pref], destDmg=prof[dest], jj=v.m[2]>0;
  /* How long the ordered move actually takes. A Walk 3 assault cannot
     execute the same order as a 6/9 striker, and pretending otherwise is
     how you get told to stroll across open ground for three turns. */
  const REP=[2,6,12,18];
  const mp=Math.max(v.m[1]||0, v.m[2]||0);
  const gapHex=Math.abs(REP[cur]-REP[dest]);
  const turnsNeeded= mp>0 ? Math.ceil(gapHex/mp) : 99;
  const slow=(mp<=4);

  /* Is this unit pulled toward a mission objective this turn? If so it still
     gets a coherent combat order, but the objective reshapes the headline
     and adds the mission step, so the lance works the objective without
     every unit robotically beelining the same marker. */
  const obj=objectiveFor(u,roll);
  o.objective=obj?{type:obj.type,name:obj.name}:null;

  if(intent==='charge'){
    const inPlace=(dest===cur);
    o.headline=inPlace?'Dig in and trade':'Go, go, go';
    o.want=inPlace?'Commit':'Close hard';
    o.why=inPlace
      ? `This is your ground. Stand at ${cb} and trade blows, do not give an inch.`
      : `No half measures. You will eat some return fire getting to ${db}, take it and keep going.`;
    o.steps=[inPlace?'Plant your feet right here and put everything you have on the target.'
                    :`Full throttle toward the enemy until you are inside ${BAND_HEX[dest]}.`,
      jj?'Kick the jump jets and drop into the best firing arc you can reach.'
        :`Take the shortest line to ${BAND_HEX[dest]}, terrain be damned.`,
      inPlace?'Do not give ground, even for a better firing position.'
             :'Speed matters more than cover on this one. Get there.'];
    /* Manner steps say HOW to move, never WHERE. An objective replaces the
       destination, so only these survive the overlay below. */
    o.manner=[jj?'Kick the jump jets and drop into the best firing arc you can reach.'
                :'Speed matters more than cover on this one. Take the shortest line you can.',
      'You will eat some return fire on the way. Take it and keep going.'];
  } else if(intent==='close'){
    o.headline='Close your range';
    o.want= RS==='as' ? `Wants ${pb} · ${best} dmg` : `Wants ${pb}`;
    o.why = destDmg>dmgHere
      ? (RS==='as'
          ? `Your guns are near useless out here, only ${dmgHere} at ${cb}. Get to ${db} and it jumps to ${destDmg}. Close it up.`
          : `Your guns bite a lot harder at ${db} than they do out here, and the to-hit is kinder in close. Close it up.`)
      : `Damage does not change either way, but you want to be in their face. Get inside and start swinging.`;
    o.steps=[`Push in until you are inside ${BAND_HEX[dest]}.`,
      slow?'You are not quick. Move cover to cover, do not stroll across the open.'
          :'Watch yourself on the way, they will be gunning for you the moment you commit.',
      jj?'Jump it if the ground gets in your way.':'Stay off open ground unless it is genuinely the quicker route in.'];
    o.manner=[slow?'You are not quick. Move cover to cover, do not stroll across the open.'
                  :'Watch yourself on the way, they will be gunning for you the moment you commit.',
      jj?'Jump it if the ground gets in your way.':'Stay off open ground unless it is genuinely the quicker route in.'];
  } else if(intent==='open'){
    o.headline='Open the range, now';
    o.want= RS==='as' ? `Wants ${pb} · ${best} dmg` : `Wants ${pb}`;
    o.why = destDmg>dmgHere
      ? (RS==='as'
          ? `You are sitting too close for your own good. Your guns want ${db}, where you are hitting for ${destDmg}. Back off and let them work.`
          : `You are sitting too close for your own good. This loadout does its real work at ${db}. Back off and let it.`)
      : `Same damage either way, so take the safer ground. Fewer of their guns can reach you out at ${db}.`;
    o.steps=[`Fall back to ${BAND_HEX[dest]}, and keep your face to them the whole way.`,
      'Do not turn your back on them, not for a second.',
      'If a shot is not worth the exposure, break line of sight and keep moving.'];
    o.manner=['Keep your face to them the whole way, do not turn your back.',
      'If a shot is not worth the exposure, break line of sight and keep moving.'];
  } else {
    const pressing=(score>=10);
    o.headline='Hold your ground';
    o.want= delta===0
      ? (RS==='as' ? `Best band · ${best} dmg` : 'Best band')
      : `Wants ${pb}, holding`;
    o.why= delta===0
      ? `You are exactly where you want to be. ${cb.charAt(0).toUpperCase()+cb.slice(1)} is your sweet spot, stay put.`
      : pressing
        ? 'Tighter than you would like, but you have got the nerve for it. Stand and trade.'
        : 'You are out of position, but moving now costs you more than it gains. Sit tight and wait for your shot.';
    o.steps=['Hold this line. Shift only if it buys you a cleaner shot.',
      'Get behind whatever cover does not cost you the shot.',
      'Keep your exposure down, the fewer of them that can see you, the better.'];
    o.manner=['Get behind whatever cover does not cost you the shot.',
      'Keep your exposure down, the fewer of them that can see you, the better.'];
  }

  /* Overlay the objective on the combat order it just built. The unit still
     moves and shoots sensibly, but its priority this turn is the mission. */
  if(obj){
    // Object.hasOwn guards against prototype keys (constructor, __proto__)
    // being passed as a type and returning a truthy non-objective.
    const ot=objType(obj.type);
    const tgt=obj.name||ot.noun;
    o.want='On mission';
    if(obj.type==='vip'){
      o.headline='Go after the marked target';
      o.why=`Orders are to hunt ${tgt}. Press toward it and put your fire on it over easier targets.`;
      o.steps=[`Close on ${tgt} and keep the pressure on it.`, ...o.manner];
    } else if(obj.type==='recon'){
      o.headline='Break off and scan';
      o.why=`This turn the mission comes first. Get to ${tgt} and run the scan instead of pressing the attack.`;
      o.steps=[`Move onto ${tgt} and hold fire once you are in range, the scan is the job this turn.`, o.manner[0]];
    } else if(obj.type==='destroy'){
      o.headline='Push for the objective';
      o.why=`Orders are to destroy ${tgt}. Advance on it and bring it down once you are in range.`;
      o.steps=[`Advance on ${tgt} and put your fire on it the moment it is in range.`, ...o.manner];
    } else { // hold
      o.headline='Take and hold the ground';
      o.why=`Orders are to reach and hold ${tgt}. Get onto it and stay, do not get drawn off chasing kills.`;
      o.steps=[`Move onto ${tgt} and hold there, face the enemy but do not chase them off it.`, ...o.manner];
    }
  }


  if(has(u,'STL')) o.notes.push('Your armour is built for this. Stay out at range and hug what cover you can, you are hard to pin down out there.');
  if(has(u,'ECM')) o.notes.push('Keep your ECM close enough to cover the rest of the lance, that is worth more than the extra ground.');
  if(has(u,'TAG')) o.notes.push('You are on TAG duty. Paint the target, let someone else land the killing blow.');
  if(has(u,'RCN')) o.notes.push('You are the eyes out here. Push forward for the spot even if the numbers are not in your favour.');
  if(wantsContact && cur===0 && !(obj && obj.type==='recon'))
    o.notes.push('You are in their face now, throw the punch.');
  if(has(u,'AMS')) o.notes.push('Your AMS has your back against their missiles, do not let that dictate where you go.');
  if(RS==='as' && has(u,'ENE')) o.notes.push('All energy on this one, you will never run dry. Keep the trigger down.');
  const ht=abilVal(u,'HT',cur);
  if(ht>0) o.notes.push(`You are packing HT ${ht} at this range. Dump that heat on whatever you hit, or hit anything that does not track heat that bit harder.`);
  if(RS==='as'){
    const AS_BAND_MAX=[6,24,42,60];
    /* Band maxima are inches, but the stored movement is Classic MP, so it
       has to be converted first. Alpha Strike move is twice the walk MP. */
    const moveIn=Math.max((v.m[0]||0)*2,(v.m[2]||0)*2);
    const reach=AS_BAND_MAX[pref]+moveIn;
    o.notes.push(`Within about ${reach}" you can reach this turn, go for the lowest TMM you can find, an easy-to-hit target beats a juicier one you cannot land a shot on.`);
    const t=tmmOf(v);
    const staying=(intent==='hold'&&dest===cur);
    const jt=(t.jump!=null && t.jump!==t.ground) ? t.jump : null;
    if(staying) o.notes.push(`Shooting back at this one: TMM ${t.ground} if it moves${jt!=null?`, ${jt} if it jumps`:''}, and 0 if it stands still this turn.`);
    else addReturnFire(false);
  }
  if(RS==='as'){
    const ovReach = cur<=1 || has(u,'OVL');
    const room = 3-u.heat;
    if(v.o>0 && ovReach && room>0){
      const use=Math.min(v.o,room);
      o.notes.push(`You can push ${use} points of overheat for +${use} damage, but you will end the turn on heat ${u.heat+use}.`
        + (u.heat+use===3?' That puts you one step from shutdown, so make the shot count.':''));
    } else if(v.o>0 && ovReach && room<=0){
      o.notes.push(`You have the overheat in you, but any more heat drops you into shutdown. Keep it cool this turn.`);
    } else if(v.o>0 && !ovReach){
      o.notes.push(`Your overheat does nothing out past medium without OVL. Close the range or keep it cool.`);
    }
    if(u.heat>0) o.notes.push(`You are running at heat ${u.heat}, that is +${u.heat} to hit and ${u.heat*2} inches off your ground speed. Skip the attack this turn and you cool straight back to zero.`);
  } else if(v.o>0 && u.heat<=4){
    o.notes.push('You have heat to spare. Run the hot weapons this turn, you can afford it.');
  }
  if(u.dmg==='hurt') o.notes.push('You have taken damage. Fight smart, not like you have got nothing to lose.');
  if(u.gun!=null){
    if(u.gun<=2) o.notes.push(`You are an elite gun. Take the shots a lesser pilot would not risk, push the range.`);
    else if(u.gun<=3) o.notes.push(`You can shoot. Hold a longer band than you normally would, you have got the aim for it.`);
    else if(u.gun>=5) o.notes.push(`You are green on the trigger. Get in closer, the numbers are kinder there.`);
  }
  if(u.pil!=null && u.pil>=5 && (intent==='charge'||wantsContact||jj))
    o.notes.push(`You are shaky on your feet. Think twice before you jump or throw a punch this turn.`);
  const pz=personaOf(u);
  if(pz.m>=3) o.notes.push('This one is a glory hunter. Expect them to take the fight to the enemy whether it is wise or not.');
  else if(pz.m>0) o.notes.push('This pilot leans forward. Give them the aggressive read when it is a close call.');
  else if(pz.m<=-4) o.notes.push('This one wants to go home in one piece. They will take the careful option every time.');
  else if(pz.m<0) o.notes.push('This pilot plays it safe. When in doubt, they hold or give ground.');

  /* Speed reality check. The order can be right and still be unachievable.
     Not on a charge, where the whole point is that speed beats cover. */
  if(intent==='close' && dest!==cur && turnsNeeded>=2)
    o.notes.push(`At ${mp} MP that is roughly ${turnsNeeded} turns of closing before your guns are where you want them. Expect to eat fire on the way in, so use cover rather than the direct line.`);
  if(intent==='charge' && dest!==cur && turnsNeeded>=2)
    o.notes.push(`At ${mp} MP this still takes roughly ${turnsNeeded} turns to cross. You are committing to all of it, so be sure the trade is worth it.`);
  if(intent==='open' && slow)
    o.notes.push('You are slow. If they want to stay on you, you will not shake them off, so be ready to turn and fight rather than get run down from behind.');
  if(intent==='hold' && delta>0 && slow && mp>0)
    o.notes.push('You are too slow to close this gap quickly. Make them come to you, and make the ground between you as unpleasant as possible.');

  if(u.flanked){
    o.notes.push('You are flanked. Whatever else you do, stop them getting behind you: put terrain or the map edge at your back and turn to face the bigger threat.');
    o.notes.push('If you cannot cover both, shoot the one that can hurt you most and accept the other one gets a shot in.');
  }

  /* Ammo pressure. An ammo-fed mech deep into a game is a conservation
     decision the player should be prompted on; an energy mech never is.
     Scaled by how ammo-reliant the loadout is and how many turns have
     passed, since exact rounds are unknowable. In Alpha Strike the ENE
     ability is the game's own "never runs dry" flag, so defer to it there
     (Plasma Rifles and the like read as energy at AS abstraction). */
  const ap=ammoProfile(v);
  const eneOverride = RS==='as' && has(u,'ENE');
  if(ap.share>0 && turn>=3 && !eneOverride){
    const heavy=ap.share>=0.6;
    if(turn>=6 && heavy)
      o.notes.push(`You have been leaning on ammo weapons for a while now. Assume your ${ap.main} is close to dry, make every remaining volley count and do not waste it on a low-percentage shot.`);
    else if(turn>=6)
      o.notes.push(`Your ${ap.main} has been working since the start. Keep an eye on what is left and save it for a shot worth taking.`);
    else if(heavy)
      o.notes.push(`You are ammo-dependent, so watch your load. Do not burn your ${ap.main} on a shot you are not likely to land.`);
  }

  if(dmgHere<=0){
    o.fire = canIndirect
      ? 'Nothing reaches direct from here. Drop it indirect if you have got a spotter.'
      : 'Nothing you are carrying reaches at this range. Hold your fire.';
  } else if(RS==='as'){
    const ovReach = cur<=1 || has(u,'OVL');
    const use = (v.o>0&&ovReach) ? Math.min(v.o,Math.max(0,3-u.heat)) : 0;
    o.fire = use>0
      ? `${dmgHere} damage at ${cb}, or push it to ${dmgHere+use} if you spend ${use} OV. That leaves you on heat ${u.heat+use} going into next turn.`
      : `${dmgHere} damage at ${cb}.`+(u.heat>0?` You are running hot, heat ${u.heat} adds +${u.heat} to your to-hit.`:'');
  } else {
    const heatCap = u.heat>=24 ? 'You are about to cook. Fire one weapon at most.' :
                    u.heat>=19 ? 'Ammo is cooking off at this heat. Fire light or not at all.' :
                    u.heat>=17 ? 'Fire light, your heat is critical.' :
                    u.heat>=14 ? 'You are rolling to stay switched on. Hold back your hottest guns.' :
                    u.heat>=8  ? 'You are taking +1 to hit on top of the movement penalty. Leave the worst offenders cold.' :
                    u.heat>=5  ? 'You are down a movement point already. Mind what you add to the pile.' :
                    'Let everything go.';
    o.fire = `Everything on your sheet that reaches ${cb} is live, roll each weapon against its own target number. ${heatCap}`;
  }
  const tl=TARGETS[v.r]||TARGETS.Skirmisher;
  o.target=tl[0]; o.alts=tl.slice(1);

  /* Objective overrides the target line, after the combat fire block has set
     its default. A mission target beats the generic role priority. */
  if(obj){
    const tgt=obj.name||objType(obj.type).noun;
    if(obj.type==='vip'){ o.target=`${tgt}, this is the priority kill`; o.alts=['whatever is between you and it']; }
    else if(obj.type==='destroy'){ o.target=`${tgt}, once anything else shooting at you is dealt with`; o.alts=['whatever is shooting at you right now']; }
    else if(obj.type==='recon'){
      o.fire='Hold fire this turn if you are in scan range. A shot gives your position away for nothing.';
      o.target='no one, you are on the scan'; o.alts=[];
    }
    // 'hold' keeps its normal combat target: you hold the ground and shoot normally
  }
  return o;
}


/* ---------- data ---------- */
function normalise(raw){
  /* Run MP is Walk x 1.5 rounded UP. An earlier catalogue build rounded down,
     which quietly cost every odd-walk 'Mech a hex of run. The data is fixed,
     but mechs.json is force-cached, so a stale copy can still turn up in a
     player's browser. Floor the run value here so the tool is correct either
     way. Never clamp downward: MASC and superchargers legitimately run higher. */
  const mp=s=>{const w=/Walk (\d+)/.exec(s||''),r=/Run (\d+)/.exec(s||''),j=/Jump (\d+)/.exec(s||'');
    const walk=w?+w[1]:0;
    return [walk,Math.max(r?+r[1]:0,Math.ceil(walk*1.5)),j?+j[1]:0];};
  const out=[];
  for(const c of raw){
    const vs=[];
    for(const v of (c.variants||[])){
      const bd=v.bf_damage||{};
      if(!(bd.short||bd.medium||bd.long||bd.extreme)) continue;
      vs.push({n:v.name,r:v.role||'Skirmisher',
        d:[bd.short|0,bd.medium|0,bd.long|0,bd.extreme|0],
        a:v.bf_armor|0,s:v.bf_structure|0,o:v.bf_overheat|0,
        b:v.bf_abilities||'',m:mp(v.movement),pv:v.pv|0,bv:v.bv|0,
        /* Tonnage can differ per variant: the Blackjack BJ-1 is 45 tons while
           the BJ2-O OmniMech under the same chassis name is 50. Falls back to
           the chassis figure when a variant does not carry its own. */
        t:(v.tons!=null?v.tons:c.tons)|0,
        /* Tech has to come off the variant. Plenty of chassis are filed as
           "Mixed" while individual variants are pure Clan, and reading the
           chassis would hand those Inner Sphere range bands. */
        tech:(v.technology||c.technology||'').includes('Clan')?'C':'IS',
        e:eraOfVariant(v),f:(v.factions||c.factions||[]),
        w:(v.weapons||[]),hs:v.heatsinks||''});
    }
    if(vs.length) out.push({c:c.chassis,t:c.tons,tech:(c.technology||'').includes('Clan')?'C':'IS',v:vs});
  }
  // ignore leading punctuation so "'Gestalt" files under G, not above A
  const sortKey=n=>String(n).replace(/^[^A-Za-z0-9]+/,'').toLowerCase();
  out.sort((a,b)=>sortKey(a.c).localeCompare(sortKey(b.c))||a.t-b.t);
  return out;
}
/* Combat vehicles. Their Alpha Strike block comes from the Master Unit List
   and is complete, so they are fully playable here, but they are NOT 'Mechs
   and the order model has to know it: no heat, no jump, and a motive system
   that degrades movement when hit instead of a critical. */
const MOTIVE = { t:'Tracked', h:'Hover', w:'Wheeled', v:'VTOL',
                 g:'WiGE', n:'Naval', s:'Submarine' };
function motiveOf(bfMove){
  const m=/([a-z])\s*$/.exec(String(bfMove||''));
  return m ? (MOTIVE[m[1]]||'') : '';
}
/* Alpha Strike move is in inches; the rest of this tool thinks in Classic MP,
   which is inches / 2. Vehicles have no jump, so the third slot stays 0. */
function vehMP(bfMove){
  const g=/(\d+)\s*"/.exec(String(bfMove||''));
  const walk=g?Math.max(1,Math.round(parseInt(g[1],10)/2)):0;
  return [walk, Math.ceil(walk*1.5), 0];
}
/* Accepts an array, an object keyed by era, or nothing, and always returns an
   array of faction names or null. Defensive because the vehicle catalogue and
   the 'Mech catalogue disagree about this field's shape. */
function asFactionList(x){
  if(Array.isArray(x)) return x.length?x:null;
  if(x && typeof x==='object'){
    const out=new Set();
    for(const k of Object.keys(x)){
      const v=x[k];
      if(Array.isArray(v)) v.forEach(n=>out.add(n));
      else if(typeof v==='string') out.add(v);
    }
    return out.size?[...out]:null;
  }
  return null;
}

function normaliseVehicles(raw){
  const out=[];
  for(const c of raw||[]){
    const vs=[];
    for(const v of c.variants||[]){
      const d=v.bf_damage||{};
      if(!(d.short||d.medium||d.long||d.extreme)) continue;   // unarmed transports
      vs.push({
        n:v.full_name||((c.chassis+' '+v.name).trim()),
        r:v.role||'Skirmisher',
        d:[d.short|0,d.medium|0,d.long|0,d.extreme|0],
        /* Armour and structure were missing entirely, so every vehicle
           rendered "ARM undefined/undefined" and had no damage track: the
           Fresh/Damaged/Crippled state is derived from these. Overheat is
           always zero because vehicles carry no heat sinks. */
        a:v.bf_armor|0, s:v.bf_structure|0, o:0,
        b:v.bf_abilities||'', m:vehMP(v.bf_move), pv:v.pv|0, bv:v.bv|0,
        t:(v.tons!=null?v.tons:c.tons)|0,
        tech:(v.technology||c.technology||'').includes('Clan')?'C':'IS',
        e:eraOfVariant(v),
        /* 'Mechs carry factions as an array; the vehicle pull writes an object
           keyed by era, and an empty one is still truthy. Passing that through
           made buildGenFilters throw on for...of, which killed afterData and
           with it readHandoff, so no imported force resolved at all. Coerce to
           an array whatever shape arrives. */
        f:asFactionList(v.factions) || asFactionList(c.factions) || [],
        w:[], hs:'',
        veh:true, motive:motiveOf(v.bf_move), bfMove:v.bf_move||''
      });
    }
    if(vs.length) out.push({c:c.chassis,t:c.tons,veh:true,
      tech:(c.technology||'').includes('Clan')?'C':'IS',v:vs});
  }
  return out;
}
let dataReady=false;
async function loadVehicles(){
  try{
    const r=await fetch('vehicles.json?v=1',{cache:'force-cache'});
    if(!r.ok) return;
    const vs=normaliseVehicles(await r.json());
    if(!vs.length) return;
    DB=DB.concat(vs).sort((a,b)=>a.c.localeCompare(b.c));
    const st=document.getElementById('dataStatus');
    if(st) st.textContent += ` Plus ${vs.length} vehicle chassis.`;
    /* afterData rebuilds these straight after us on the main path; on the
       fallback path it has already run, so rebuild to pick the vehicles up. */
    if(dataReady){ buildChassis(); buildGenFilters(); }
  }catch(e){ /* vehicles.json is optional */ }
}

async function loadData(){
  const st=document.getElementById('dataStatus');
  try{
    /* Bump CATALOGUE_V whenever mechs.json changes. force-cache is worth
       keeping for a 15MB file, but without a version key returning players
       keep the old copy indefinitely. v2 = run-MP rounding correction. */
    const CATALOGUE_V='2';
    const r=await fetch('mechs.json?v='+CATALOGUE_V,{cache:'force-cache'});
    if(r.ok){
      const n=normalise(await r.json());
      if(n.length>FALLBACK.length){
        DB=n;
        st.textContent=`Full roster loaded. ${DB.length} chassis, ${DB.reduce((a,x)=>a+x.v.length,0)} variants.`;
        /* Vehicles must be in DB BEFORE the hand-off is read. Loading them
           after afterData() meant readHandoff could not resolve a single
           vehicle in an incoming force, so a campaign lance containing a tank
           arrived short. Await them first, then read the hand-off. */
        await loadVehicles();
        return afterData();
      }
    }
  }catch(e){}
  DB=FALLBACK;
  await loadVehicles();
  st.textContent=`Core roster: ${DB.length} chassis, ${DB.reduce((a,x)=>a+x.v.length,0)} variants. Sits beside mechs.json for the full catalogue.`;
  afterData();
}
function afterData(){
  dataReady=true;
  buildChassis(); buildGenFilters();
  /* A force arriving in the URL from the Lance Builder or Campaign Tracker is
     a deliberate new game, so it takes precedence over whatever was saved. */
  if(!/[#&](?:force|lance)=/.test(location.hash||'')) restoreSession();
  readHandoff();
  /* From here on every render persists. The immediate save covers a force
     that arrived in the URL, which would otherwise not be written until the
     player touched something. */
  sessionReady = true;
  saveSession();
  document.getElementById('chassisFind').oninput=buildChassis;
  buildPChassis();
  document.getElementById('pChassisFind').oninput=buildPChassis;
}
/* Player-force pickers, parallel to the OpFor ones but feeding players[]. */
function buildPChassis(){
  const sc=document.getElementById('pSelChassis');
  const q=(document.getElementById('pChassisFind').value||'').trim().toLowerCase();
  const rows=DB.map((c,i)=>[c,i]).filter(([c])=>!q||dualName(c).toLowerCase().includes(q));
  sc.innerHTML = rows.length
    ? rows.map(([c,i])=>`<option value="${i}">${esc(dualName(c))} · ${c.t}t</option>`).join('')
    : '<option value="-1">No chassis matches that</option>';
  sc.onchange=buildPVariant; buildPVariant();
}
function buildPVariant(){
  const i=+document.getElementById('pSelChassis').value;
  const sv=document.getElementById('pSelVariant');
  if(!DB[i]){ sv.innerHTML='<option value="-1">—</option>'; return; }
  sv.innerHTML=DB[i].v.map((v,j)=>`<option value="${j}">${esc(v.n)} · ${esc(v.r)}</option>`).join('');
}
/* A player mech carries only what the OpFor needs to target it: identity,
   TMM inputs (movement is on the variant), and a live damage state. No
   persona, no orders — these are never given orders. */
function mkPlayer(c,v,pilot){
  return {uid:uidSeq++,chassis:c.c,tons:(v.t||c.t),tech:(v.tech||c.tech),veh:!!v.veh,motive:v.motive||'',v,
    pilot:String(pilot||'').slice(0,60),
    arm:v.a,str:v.s,manualCond:'fresh',forceCrip:false,moved:'moved',dead:false,manual:true};
}

/* ---------- unit factory ---------- */

/* ---------------- Pilot flavour ----------------
   Name and background tables ported from the Lance Builder so the two tools
   name warriors the same way. Clan and Inner Sphere are picked per unit from
   its own tech rather than from a faction dropdown, which is more accurate for
   a mixed force. Backgrounds are not decoration: each one implies a
   temperament, so rolling a pilot also sets how they will fight. */
const IS_FIRST_NAMES=['Aiden','Alexei','Brynn','Callum','Cassandra','Cole','Dana','Derek','Elena','Fiona','Galen','Hank','Ingrid','James','Kira','Lars','Mara','Nathan','Nessa','Owen','Pavel','Quinn','Regan','Seth','Tara','Victor','Wade','Yuki','Zara','Marcus','Lena','Donal','Petra','Rafe','Suki','Tobias','Valeria','Wyatt','Xander','Yolanda','Zeke','Anton','Britta','Carlos','Diana','Ethan','Freya','Grant','Hana','Ivan','Jade'];
const IS_LAST_NAMES=['Acheson','Bauer','Calloway','Decker','Eriksson','Fontaine','Greene','Harlow','Innis','Jarvis','Kessler','Lawson','Malone','Navarro','Ortega','Parrish','Quinn','Rashid','Sterling','Thorne','Ueda','Vasquez','Wren','Xiao','Yates','Zimmer','Albright','Brennan','Castillo','Dubois','Espinoza','Frost','Gallagher','Holt','Ingram','Johansson','Kwan','Lindqvist','MacLeod','Nakamura','Okafor','Petrov'];
const IS_CALLSIGNS=['Ace','Anvil','Banshee','Blackout','Blaze','Blindside','Bloodhound','Boomer','Breach','Brimstone','Bulldog','Burnout','Buzzsaw','Cipher','Cobalt','Colt','Crash','Crusher','Dagger','Deadshot','Deuce','Dice','Diesel','Dispatch','Dreadnought','Drifter','Drumroll','Eclipse','Eight-Ball','Ember','Enforcer','Exile','Falcon','Fang','Firebrand','Firestorm','Flash','Flint','Foxhound','Frostbite','Ghost','Glacier','Gravel','Grimm','Grinder','Gunslinger','Hammer','Hardcase','Havoc','Hazard','Highball','Hotshot','Hound','Hurricane','Icepick','Ignite','Impactor','Ironside','Jackknife','Jinx','Joker','Jolt','Judge','Juggernaut','Killswitch','Kingpin','Knuckle','Lancer','Leadfoot','Leadsinger','Lockjaw','Lucky','Magnum','Maverick','Mayhem','Mirage','Mongoose','Nailgun','Nightfall','Nomad','Oddball','Onyx','Outlaw','Overload','Padlock','Pariah','Patchwork','Payback','Pilgrim','Piston','Pitfall','Plague','Predator','Prophet','Quickdraw','Railgun','Rampage','Rattler','Reaper','Reckless','Redline','Ricochet','Riddler','Riptide','Roughneck','Roundhouse','Rubble','Runaway','Rusty','Sabre','Sandstorm','Savage','Scorch','Scrambler','Scrapyard','Shockwave','Shrapnel','Sidewinder','Siege','Sixgun','Slammer','Slapshot','Sledge','Slipstream','Slowburn','Smokescreen','Snakebite','Specter','Spike','Spitfire','Stalker','Static','Steelhorse','Stonewall','Stormfront','Striker','Tailspin','Tempest','Throttle','Thunder','Tombstone','Torque','Tracer','Triage','Trigger','Tripwire','Tumbler','Typhoon','Undertaker','Venom','Vertigo','Viking','Viper','Voltage','Vortex','Warpath','Warthog','Widowmaker','Wildcard','Wildfire','Wipeout','Wraith','Wrecker','Zero','Zipline'];
const CLAN_FIRST_NAMES=['Aidan','Aleksandr','Alaric','Anastasia','Bjorn','Brett','Caden','Callandre','Chandra','Conal','Dagmar','Damon','Dante','Diana','Dirk','Drake','Eleyna','Erik','Ethan','Falko','Freya','Galen','Garth','Gerd','Gideon','Gunnar','Hanse','Helga','Henrik','Ingrid','Ivan','Jal','Jana','Jarek','Jasmine','Jez','Jonas','Kael','Karyn','Kerensky','Kira','Klaus','Kristoff','Lars','Lena','Lexa','Liam','Loremaster','Lucien','Maddox','Marit','Mira','Morgan','Naomi','Natasha','Nicolai','Niels','Nina','Niko','Odin','Olga','Oskar','Pavel','Petr','Petra','Pilar','Ranna','Raven','Rex','Rhys','Rolf','Romulus','Rosalind','Ruark','Sable','Sacha','Samira','Sanne','Sara','Selene','Seth','Sigrid','Soren','Strana','Sven','Tasha','Tomas','Torren','Ulric','Unn','Valdis','Valten','Viktor','Vivi','Wulfgar','Xander','Yael','Ymir','Zane','Zara','Zeta'];
const CLAN_BLOODNAMES=['Amirault','Bekker','Carns','Crichell','Danforth','Devereaux','Drummond','Fetladral','Folkner','Furey','Gabrowski','Hazen','Heller','Icaza','Jewel','Jorgensson','Kerensky','Koga','Labov','Laren','Malthus','Mattlov','McKibben','Mehta','Nishoko','Osis','Phan','Pryde','Radick','Showers','Snuka','Taney','Tcherenkoff','Truscott','Uhl','Ulric','Vickers','Ward','Winson','Yeh','Zalman'];
const CLAN_CALLSIGNS=['Bane','Bloodfang','Bowman','Burrock','Carew','Claw','Deathstrike','Desolator','Dire Wolf','Doomseeker','Dusk','Embattled','Executioner','Fastpaw','Firehawk','Gatekeeper','Ghostbear','Grimclaw','Huntmaster','Iceprowl','Ironjaw','Jadewing','Jaguar','Killfury','Kinslayer','Kraken','Lair','Mastiff','Nightstrike','Northwind','Novaprowl','Overlord','Packmaster','Prowl','Razorclaw','Reaver','Sandpiper','Seeker','Shadowbane','Skullsplitter','Smokejag','Stalker','Starfang','Stormcrow','Sunhawk','Swiftkill','Talon','Timberwolf','Trothkin','Turkina','Viper','Warbird','Widowfang','Windclaw','Wolfhound','Wolvesfire','Zellbrigen'];
const IS_BACKGROUNDS=['Former House Regular','Mercenary Veteran','Dispossessed Noble','ComStar Adept','Periphery Raider','Bounty Hunter','Federated Suns Loyalist','Draconis Combine Samurai','Lyran Hauptmann','Capellan Warrior House','Free Worlds Irregulars','Wolf\'s Dragoons Veteran','Star League Remnant','Young Hotshot','Grizzled Veteran','Solaris Gladiator','Ex-Pirate','NAIS Graduate'];
const CLAN_BACKGROUNDS=['Decorated Sibko Graduate','Trial of Position: Three Kills','Trial of Position: Two Kills','Trial of Position: One Kill, Hard Won','Bloodnamed Warrior','Freeborn Fighter','Elemental Cross-Trained','Veteran of the Invasion','Tukayyid Survivor','Home Cluster Warrior','Zellbrigen Purist','Star Captain','Galaxy Commander\'s Protege','Trial of Grievance Veteran','Dezgra Redemption'];
const BG_LEAN={"Young Hotshot": "reckless", "Periphery Raider": "aggressive", "Bounty Hunter": "aggressive", "Solaris Gladiator": "aggressive", "Ex-Pirate": "timid", "Mercenary Veteran": "cautious", "Grizzled Veteran": "cautious", "Dispossessed Noble": "aggressive", "Draconis Combine Samurai": "aggressive", "Lyran Hauptmann": "cautious", "ComStar Adept": "cautious", "NAIS Graduate": "cautious", "Star League Remnant": "balanced", "Former House Regular": "balanced", "Federated Suns Loyalist": "balanced", "Capellan Warrior House": "balanced", "Free Worlds Irregulars": "balanced", "Wolf's Dragoons Veteran": "balanced", "Trial of Position: Three Kills": "aggressive", "Decorated Sibko Graduate": "aggressive", "Bloodnamed Warrior": "aggressive", "Freeborn Fighter": "aggressive", "Trial of Grievance Veteran": "aggressive", "Dezgra Redemption": "reckless", "Trial of Position: One Kill, Hard Won": "reckless", "Home Cluster Warrior": "timid", "Tukayyid Survivor": "cautious", "Veteran of the Invasion": "cautious", "Zellbrigen Purist": "balanced", "Trial of Position: Two Kills": "balanced", "Elemental Cross-Trained": "balanced", "Star Captain": "balanced", "Galaxy Commander's Protege": "balanced"};

function pickFrom(a){ return a[Math.floor(Math.random()*a.length)]; }
/* Culture comes from the force, not the machine. A Kurita warrior in a salvaged
   Puma is still a Kurita warrior, and a Clan warrior who has taken an Inner
   Sphere 'Mech as isorla is still a Clan warrior. Only fall back to the chassis
   tech when there is no faction to go on, which is hand-built forces. */
const CLAN_FACTIONS=/^(Clan|Society$)/;
function isClanFaction(fac){ return !!fac && CLAN_FACTIONS.test(fac); }
function clanPilotOf(u){
  return (u && u.clanPilot!=null) ? !!u.clanPilot : !!(u && u.tech==='C');
}
function rollPilotName(clan){
  if(clan){
    /* Clan warriors carry one name. A Bloodname is earned in a Trial of
       Bloodright, so only a minority have one. */
    const first=pickFrom(CLAN_FIRST_NAMES);
    const name=Math.random()<0.15 ? first+' '+pickFrom(CLAN_BLOODNAMES) : first;
    return name+' "'+pickFrom(CLAN_CALLSIGNS)+'"';
  }
  return pickFrom(IS_FIRST_NAMES)+' '+pickFrom(IS_LAST_NAMES)+' "'+pickFrom(IS_CALLSIGNS)+'"';
}
function rollPilotBackground(clan){ return pickFrom(clan?CLAN_BACKGROUNDS:IS_BACKGROUNDS); }

/* Cameo. Valtteri has done more to shake bugs out of this tool than anyone, so
   he turns up now and then as an Inner Sphere pilot. Rasalhague because the
   Republic was founded by Scandinavians, and a shakedown pilot because that is
   what he actually does. Deliberately kept out of the random background table
   so he only ever appears as the whole pilot, never as a stray background. */
const CAMEO={ name:'Valtteri Hyvärinen "Redline"', background:'Rasalhague Shakedown Pilot', persona:'cautious', rate:0.02 };
function cameoAvailable(cohort,self){
  return (cohort||[]).every(x=>x===self || x.pilot!==CAMEO.name);
}
function rollPilot(u,cohort){
  /* Vehicle crews are not MechWarriors: no Bloodnames, no sibko backgrounds,
     no zellbrigen. Give them a name and a neutral temperament rather than a
     'Mech pilot's history. */
  if(u && u.veh){
    u.pilot = pickFrom(IS_FIRST_NAMES)+' '+pickFrom(IS_LAST_NAMES);
    u.background = 'Vehicle Crew';
    u.persona = 'cautious';
    return u;
  }
  const clan = clanPilotOf(u);
  if(!clan && Math.random()<CAMEO.rate && cameoAvailable(cohort||force,u)){
    u.pilot=CAMEO.name; u.background=CAMEO.background; u.persona=CAMEO.persona;
    return u;
  }
  u.pilot = rollPilotName(clan);
  u.background = rollPilotBackground(clan);
  u.persona = BG_LEAN[u.background] || 'balanced';
  return u;
}


function mkUnit(c,v,opts){
  if(typeof opts==='string'||opts==null) opts={pilot:opts||''};
  const num=x=>Number.isFinite(x)?x:null;
  return {uid:uidSeq++,chassis:c.c,tons:(v.t||c.t),tech:(v.tech||c.tech),veh:!!v.veh,motive:v.motive||'',v,pilot:String(opts.pilot||'').slice(0,60),
    gun:num(opts.gun),pil:num(opts.pil),bv:num(opts.bv),adj:num(opts.adj),
    persona:opts.persona||'balanced',background:opts.background||'',
    clanPilot:(opts.clanPilot!=null?!!opts.clanPilot:null),
    rollVal:null,flanked:false,collapsed:false,
    heat:0,motiveHits:0,arm:v.a,str:v.s,forceCrip:false,manualCond:'fresh',
    band:2,enemyMoved:false,prone:false,dead:false,order:null,lastHeadline:null,cooledBy:0};
}
function condOf(u){
  if(u.forceCrip) return 'crippled';
  // Player units are set by button, not pip tracking, so trust that directly.
  if(u.manual) return u.manualCond||'fresh';
  if(RS==='classic') return u.manualCond||'fresh';
  if(u.str<=0) return 'crippled';
  if(u.v.s>0&&u.str<=Math.floor(u.v.s/2)) return 'crippled';
  if(u.str<u.v.s) return 'hurt';
  if(u.v.a>0&&u.arm<=Math.floor(u.v.a/2)) return 'hurt';
  return 'fresh';
}
const HEATMAX=()=>RS==='classic'?30:4;
/* Ammo dependence. Energy weapons never run dry; missiles, autocannons,
   Gauss, MGs and the like carry a finite load. We can't know exact rounds
   (tonnage varies), so this models pressure over time: how much of the
   loadout is ammo-fed, which the engine turns into a conserve reminder that
   grows as a game drags on. Reads real weapon names, so it's exactly the
   kind of per-variant read a category-based tool can't do. */
const AMMO_RE=/lrm|srm|mrm|\bac\/|autocannon|gauss|machine gun|\bmg\b|ultra ac|rotary ac|streak|thunderbolt|arrow iv|narc|mortar|\batm\b|plasma|silver bullet|hag|lb \d+-x|magshot/i;
const ENERGY_RE=/laser|ppc|flamer|\btag\b/i;
/* Rocket launchers are one-shot disposables, not a sustained ammo draw, so
   they do not count toward conservation pressure. */
const RL_RE=/rocket launcher/i;
function ammoProfile(v){
  const ws=(v.w||[]).map(w=>w.replace(/^\d+x\s+/,''));
  if(!ws.length) return {share:0, main:null};
  const ammo=ws.filter(w=>AMMO_RE.test(w) && !ENERGY_RE.test(w) && !RL_RE.test(w));
  const main=ammo.sort((a,b)=>b.length-a.length)[0]||null;
  return {share:ammo.length/ws.length, main};
}
/* Standing heat dissipation for a variant, from its heat-sink string
   ("10 IS Double", "20 Clan Double", "10 Single"). Double sinks shed 2
   each, singles 1. This is the Classic cooldown the tool can know without
   being told what the mech fired, so it is offered as a starting point
   the player can nudge, not a hard truth. */
function dissipation(v){
  const hs=String(v.hs||'');
  const m=/^(\d+)/.exec(hs);
  if(!m) return 10;                       // sane default if unparseable
  const count=+m[1];
  return /double/i.test(hs) ? count*2 : count;
}
const CONDLBL={fresh:'Fresh',hurt:'Damaged',crippled:'Crippled'};

/* ---------- generator ---------- */
/* Era boundaries as the Master Unit List defines them. The Late Succession
   War splits at the Helm Memory Core recovery, and the Republic years split
   into Late Republic, Dark Age and ilClan. Deriving a unit's era from its
   introduction year is more reliable than the era label in the data, which
   disagrees with its own year on several hundred variants. */
const ERAS=[['Age of War',2005,2570],['Star League',2571,2780],
  ['Early Succession War',2781,2900],['Late Succession War - LosTech',2901,3019],
  ['Late Succession War - Renaissance',3020,3049],['Clan Invasion',3050,3061],
  ['Civil War',3062,3067],['Jihad',3068,3080],['Early Republic',3081,3100],
  ['Late Republic',3101,3130],['Dark Age',3131,3150],['ilClan',3151,9999]];
const ERAORD=ERAS.map(e=>e[0]);
function eraIdxOfYear(y){
  for(let i=0;i<ERAS.length;i++) if(y>=ERAS[i][1]&&y<=ERAS[i][2]) return i;
  return y<ERAS[0][1] ? 0 : ERAS.length-1;
}
const eraOfYear=y=>ERAORD[eraIdxOfYear(y)];
/* Only for the handful of variants with no introduction year: map an era
   label onto the first year of the matching MUL era. The catalogue uses the
   current twelve-era names, so those have to be here too; without them these
   variants resolve to no era and vanish whenever an era filter is applied. */
const OLDERA={'Age of War':2005,'Star League':2571,'Early Succession Wars':2781,
  'Late Succession Wars':2901,'Clan Invasion':3050,'Civil War':3062,'Jihad':3068,
  'Early Republic':3081,'Dark Ages':3101,'ilClan':3131,
  'Early Succession War':2781,'Late Succession War - LosTech':2901,
  'Late Succession War - Renaissance':3020,'Late Republic':3101,'Dark Age':3131};
function eraOfVariant(v){
  const m=/(\d{4})/.exec(String(v.date_introduced||''));
  if(m) return eraOfYear(+m[1]);
  const y=OLDERA[v.era]; return y?eraOfYear(y):'';
}
/* Earliest era each faction can validly appear in an Inner Sphere game.
   The data tags modern factions onto old chassis regardless of the
   timeline, so this gates them to when they actually existed. Founding
   years in comments; the Clans are gated to the Invasion because that is
   when they reach the Inner Sphere, not their 2807 founding in exile. */
const FACTION_FOUNDED={
  Marik:2271, Mercenaries:2300, Davion:2317, FedSuns:2317, Kurita:2319,
  Steiner:2340, LyranAlliance:2340, Liao:2366,                 // Great Houses
  Canopus:2530,                                                // Magistracy of Canopus
  StarLeague:2571, Outworlds:2680,                             // Outworlds Alliance
  ComStar:2788,                                                // founded as the Star League fell
  ClanWolverine:2807,  // founded in exile, Annihilated 2823, so never saw the Invasion
  Marian:2920,                                                 // Marian Hegemony
  StIvesCompact:3029, FreeRasalhague:3034, FedCom:3040,
  WordOfBlake:3052,                                            // split from ComStar
  /* The Clans form in 2807 but only reach the Inner Sphere in 3050, and this
     generates Inner Sphere opposition, so that is the useful boundary. */
  ClanWolf:3050, ClanJadeFalcon:3050, ClanGhostBear:3050, ClanSmokeJaguar:3050,
  ClanDiamondShark:3050, ClanNovacat:3050, ClanSteelViper:3050, ClanStarAdder:3050,
  ClanHellsHorses:3050, ClanIceHellion:3050, ClanBloodSpirit:3050, ClanCoyote:3050,
  ClanFireMandrill:3050, ClanGoliathScorpion:3050,
  /* Periphery and later states. Without these the gate defaults them to
     2005 and they turn up centuries before they existed. Sourced: Taurian
     Concordat 2335, Illyrian Palatinate 24th century, Tortuga Dominions
     2593, Circinus Federation 2775, Republic of the Sphere 3081. */
  Illyrian:2300, Taurian:2335, Tortuga:2593, Circinus:2775,
  RepublicOfSphere:3081,
  /* Same Invasion-contact convention as the other Clans. */
  ClanSnowRaven:3050, ClanCloudCobra:3050,
  /* PROVISIONAL - confirm against sourcebooks before trusting these.
     Society surfaces in the Wars of Reaving. Stone Lion is formed from the
     Homeworld remnant of Hell's Horses during those same wars. Wild Cat has
     no units later than 2830 in the catalogue, so it is treated as an early
     Clan on the same footing as the Wolverines rather than a late one.
     Solaris VII only reads as a faction once the games matter. Pirates are
     deliberately left ungated, they fit any era. */
  Society:3067, ClanStoneLion:3075, ClanWildCat:2807, Solaris7:2900, RimWorlds:2250,
  Pirates:2005
};
/* Last era each faction can validly appear in. The catalogue keeps tagging
   dead states onto later units, so without this Smoke Jaguar turns up in the
   Dark Age ninety years after it was Annihilated. Only factions that actually
   stopped existing are listed; everything absent runs to ilClan.
   Sourced: Clan Wolverine Annihilated 2823, Rim Worlds Republic destroyed
   2780, Clan Smoke Jaguar Annihilated 3060, St Ives Compact reabsorbed 3063,
   Illyrian Palatinate annexed 3063, Federated Commonwealth ends 3067, Clan
   Fire Mandrill and Clan Steel Viper Annihilated 3075, Word of Blake and the
   Circinus Federation both end 3081, Clan Nova Cat destroyed 3143, Republic
   of the Sphere dissolved 3151.
   Deliberately NOT listed: StarLeague, because the tag covers the original
   SLDF, the SLDF in exile and the Second Star League of 3058-3067, so any
   single end year would be wrong. ComStar is also left open pending a call
   on whether the post-Jihad remnant counts.
   PROVISIONAL, confirm before trusting: Ice Hellion, Blood Spirit, Society,
   Stone Lion, Free Rasalhague, Outworlds.
   Known limitation: there is no revival concept, so Clan Smoke Jaguar being
   reconstituted under Alaric Ward in 3151 is not modelled. The catalogue has
   no ilClan Jaguar units, so nothing is lost today. */
const FACTION_ENDED={
  RimWorlds:2780, ClanWolverine:2823,
  ClanSmokeJaguar:3060, StIvesCompact:3063, Illyrian:3063, FedCom:3067,
  ClanFireMandrill:3075, ClanSteelViper:3075, Society:3075,
  ClanIceHellion:3072, ClanBloodSpirit:3084,
  WordOfBlake:3081, Circinus:3081, ClanStoneLion:3085,
  FreeRasalhague:3103, Outworlds:3084,
  ClanNovacat:3143, RepublicOfSphere:3151
};
const factionMinEra=f=>eraIdxOfYear(FACTION_FOUNDED[f]??ERAS[0][1]);
const factionMaxEra=f=>FACTION_ENDED[f]!==undefined?eraIdxOfYear(FACTION_ENDED[f]):ERAS.length-1;
/* True when the faction existed for at least part of the given era. */
const factionAlive=(f,i)=>i===null||(factionMinEra(f)<=i&&factionMaxEra(f)>=i);
function buildGenFilters(){
  const fs=new Map(), es=new Set();
  for(const c of DB) for(const v of c.v){
    /* One malformed record must not take out the whole page: this runs
       inside afterData, and a throw here stops readHandoff from ever running. */
    const fl=Array.isArray(v.f)?v.f:asFactionList(v.f)||[];
    for(const f of fl) fs.set(f,(fs.get(f)||0)+1);
    if(v.e) es.add(v.e);
  }
  const eras=[...es].sort((a,b)=>{const i=ERAORD.indexOf(a),j=ERAORD.indexOf(b);
    return (i<0?99:i)-(j<0?99:j)||a.localeCompare(b);});
  document.getElementById('genEra').innerHTML=
    '<option value="">Any era</option>'+eras.map(e=>`<option value="${e}">${e}</option>`).join('');
  document.getElementById('genEra').onchange=paintFactions;
  paintFactions();
}
function paintFactions(){
  const era=document.getElementById('genEra').value;
  const eraIdx=era?ERAORD.indexOf(era):null;
  const sel=document.getElementById('genFaction');
  const keep=sel.value;
  /* Count what is actually playable in the chosen era, so the list never
     offers a combination that comes back empty. A faction that did not
     exist yet is excluded, and so is one whose units are all tagged to
     other eras. */
  const fs=new Map();
  for(const c of DB) for(const v of c.v){
    if(era && v.e!==era) continue;
    for(const f of (v.f||[])){
      const key=FACTION_DUPE[f]||f;
      if(!factionAlive(key,eraIdx)) continue;
      fs.set(key,(fs.get(key)||0)+1);
    }
  }
  const facs=[...fs.entries()].filter(([,n])=>n>0)
    .sort((a,b)=>pretty(a[0]).localeCompare(pretty(b[0])));
  sel.innerHTML='<option value="">Any faction</option>'
    +facs.map(([f,n])=>`<option value="${f}">${pretty(f)} (${n})</option>`).join('');
  // keep the current choice if it is still valid, else fall back to Any
  if(keep && facs.some(([f])=>f===keep)) sel.value=keep;
}
function pool(fac,era,weight){
  if(fac&&FACTION_DUPE[fac]) fac=FACTION_DUPE[fac];
  const eraIdx=era?ERAORD.indexOf(era):null;
  // A faction cannot field anything before it existed or after it was gone.
  if(fac && !factionAlive(fac,eraIdx)) return [];
  const out=[];
  for(const c of DB){
    if(weight&&weight!=='Mixed'&&cls(c.t)!==weight) continue;
    for(const v of c.v){
      if(fac&&!(v.f||[]).includes(fac)) continue;
      if(era&&v.e!==era) continue;
      out.push([c,v]);
    }
  }
  return out;
}
function rollForce(append){
  const fac=document.getElementById('genFaction').value;
  const era=document.getElementById('genEra').value;
  const st=document.getElementById('genStatus');
  let picks=[];
  if(genW==='Mixed'){
    const order=['Light','Medium','Heavy','Assault'];
    const used=new Set();
    for(let i=0;i<genN;i++){
      const want=order[i%4];
      let p=pool(fac,era,want).filter(x=>!used.has(x[0].c));
      if(!p.length) p=pool(fac,era,'').filter(x=>!used.has(x[0].c));
      if(!p.length) p=pool(fac,era,'');
      if(!p.length) break;
      const pick=p[Math.floor(Math.random()*p.length)];
      used.add(pick[0].c); picks.push(pick);
    }
  } else {
    let p=pool(fac,era,genW); const used=new Set();
    for(let i=0;i<genN;i++){
      let avail=p.filter(x=>!used.has(x[0].c));
      if(!avail.length) avail=p;
      if(!avail.length) break;
      const pick=avail[Math.floor(Math.random()*avail.length)];
      used.add(pick[0].c); picks.push(pick);
    }
  }
  if(!picks.length){
    st.className='status warn';
    st.textContent='Nothing in the roster matches that combination. Loosen the era or weight.';
    return;
  }
  // Roll temperaments too, so a generated force does not all think alike.
  // Names and backgrounds too. The background sets the temperament, so this
  // replaces the old blind persona roll rather than sitting alongside it.
  const clanForce=isClanFaction(fac);
  const units=picks.map(([c,v])=>mkUnit(c,v,{clanPilot:clanForce}));
  units.forEach(u=>rollPilot(u,units));
  force = append ? force.concat(units) : units;
  const usingBV=RS==='classic';
  const pv=units.reduce((a,u)=>a+(usingBV?(u.bv??u.v.bv??0):(u.v.pv||0)),0);
  st.className='status';
  st.textContent=`Rolled ${units.length} unit${units.length>1?'s':''}${fac?' for '+pretty(fac):''}${era?', '+era:''}. ${pv} ${usingBV?'BV':'PV'} total.`
    + (picks.length<genN?' Roster ran short of matches, so the force is smaller than asked.':'');
  renderLance(); renderOrders();
}


/* ---------- CSV ---------- */
function parseCSV(text){
  const rows=[]; let row=[],cur='',q=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(q){ if(ch==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=ch; }
    else if(ch==='"') q=true;
    else if(ch===','||ch===';'||ch==='\t'){ row.push(cur);cur=''; }
    else if(ch==='\n'){ row.push(cur);rows.push(row);row=[];cur=''; }
    else if(ch!=='\r') cur+=ch;
  }
  if(cur!==''||row.length){ row.push(cur); rows.push(row); }
  return rows.filter(r=>r.some(c=>String(c).trim()!==''));
}
const CSVCOL={
  chassis:['chassis','mech','model','type','unit','name','design'],
  variant:['variant','code','designation','config','mark','var'],
  pilot:['pilot','callsign','warrior','mechwarrior','crew','background'],
  gunnery:['gunnery','gun','gunnery skill'],
  piloting:['piloting','piloting skill','pil'],
  tonnage:['tonnage','tons','weight'],
  bv:['base value','bv','battle value','point value','pv'],
  adj:['adjusted value','adjusted bv','adjusted'],
  heat:['heat'], armour:['armour','armor','arm'], structure:['structure','struct','is','internal'],
  condition:['condition','status','damage']
};
/* Undo the spreadsheet formula guard applied on export, so a file that
   leaves this tool and comes back is unchanged. */
const unguard=t=>String(t??'').replace(/^'(?=[=+\-@\t\r])/,'');
function csvToEntries(text){
  const rows=parseCSV(text); if(!rows.length) return [];
  const head=rows[0].map(h=>String(h).trim().toLowerCase());
  const idx={};
  for(const [key,names] of Object.entries(CSVCOL)){
    const i=head.findIndex(h=>names.includes(h));
    if(i>=0) idx[key]=i;
  }
  // no recognised header: treat every row's first cell as "Chassis Variant"
  if(idx.chassis===undefined){
    return rows.map(r=>({raw:String(r[0]||'').trim()})).filter(e=>e.raw);
  }
  const num=v=>{const n=parseInt(String(v??'').trim(),10);return Number.isFinite(n)?n:undefined;};
  return rows.slice(1).map(r=>{
    const g=k=>idx[k]!==undefined?String(r[idx[k]]??'').trim():'';
    const chassis=g('chassis'), variant=g('variant');
    const e = variant ? {chassis,variant} : {raw:chassis};
    e.pilot=unguard(g('pilot')); e.heat=num(g('heat'));
    e.armour=num(g('armour')); e.structure=num(g('structure'));
    e.gun=num(g('gunnery')); e.pil=num(g('piloting'));
    e.tonnage=num(g('tonnage')); e.bv=num(g('bv')); e.adj=num(g('adj'));
    const c=g('condition').toLowerCase();
    if(c) e.condition = /crip|withdraw/.test(c)?'crippled' : /dam|hurt/.test(c)?'hurt' : 'fresh';
    return e;
  }).filter(e=>(e.chassis||e.raw));
}
function forceToCSV(){
  /* Columns 1-8 match the Lance Builder export exactly, so a force can go
     back the other way. Battle state is appended and ignored by tools that
     do not know about it. */
  /* A cell beginning = + - or @ is executed as a formula when the file is
     opened in Excel or Sheets. Pilot names can arrive from a shared #force=
     link, so neutralise them on the way out. The importer strips the guard
     again, which keeps the round trip lossless. */
  const q=v=>{
    let t=String(v??'');
    if(/^[=+\-@\t\r]/.test(t)) t="'"+t;
    return '"'+t.replace(/"/g,'""')+'"';
  };
  const n=v=>(v===''||v==null)?'':String(v);
  const head=['Name','Tonnage','Role','Base Value','Adjusted Value','Gunnery','Piloting','Background',
              'Heat','Armour','Structure','Condition'];
  const lines=[head.join(',')];
  for(const u of force){
    const bv=u.bv??u.v.bv??'';
    lines.push([
      q(`${u.chassis} ${u.v.n}`), n(u.tons), q(u.v.r),
      n(bv), n(u.adj??bv), n(u.gun), n(u.pil), q(u.pilot||''),
      n(u.heat), n(RS==='as'?u.arm:''), n(RS==='as'?u.str:''), q(CONDLBL[condOf(u)])
    ].join(','));
  }
  return lines.join('\n');
}

/* Shared by file import and the #force= hand-off from the Lance Builder. */
function ingest(list,meta,source){
  const st=document.getElementById('impStatus');
  const added=[],missed=[],loose=[],tonWarn=[];
  for(const e of list){
    if(!e) continue;
    const label=e.raw!==undefined?e.raw:((e.chassis||'')+(e.variant?' '+e.variant:''));
    if(!String(label).trim()) continue;
    const hit=resolveEntry(e);
    if(!hit){ missed.push(label); continue; }
    const [c,v,exact]=hit;
    if(!exact) loose.push(label);
    if(Number.isFinite(e.tonnage)&&e.tonnage!==c.t) tonWarn.push(`${label} reads ${e.tonnage}t, roster says ${c.t}t`);
    const u=mkUnit(c,v,{pilot:e.pilot,gun:e.gun,pil:e.pil,bv:e.bv,adj:e.adj,
      background:e.background,persona:e.persona,clanPilot:e.clanPilot});
    if(Number.isFinite(e.heat)) u.heat=Math.max(0,Math.min(HEATMAX(),e.heat));
    if(Number.isFinite(e.armour)) u.arm=Math.max(0,Math.min(v.a,e.armour));
    if(Number.isFinite(e.structure)) u.str=Math.max(0,Math.min(v.s,e.structure));
    if(e.condition==='fresh'||e.condition==='hurt'||e.condition==='crippled'){
      u.manualCond=e.condition;
      // Alpha Strike reads condition off the pips, so mirror it there too
      if(e.condition==='crippled') u.forceCrip=true;
      else if(e.condition==='hurt'&&!Number.isFinite(e.armour)) u.arm=Math.floor(v.a/2);
    }
    added.push(u);
  }
  if(!added.length){
    st.className='status warn';
    st.textContent='Nothing matched the roster. Check the chassis names in that file.';
    return false;
  }
  force=added;
  if(meta&&meta.ruleset&&RULES[meta.ruleset]) setRuleset(meta.ruleset);
  turn=(meta&&Number.isFinite(meta.turn))?meta.turn:1;
  document.getElementById('turnNo').textContent=turn;
  st.className=(tonWarn.length||missed.length)?'status warn':'status';
  st.textContent=`Imported ${added.length} unit${added.length>1?'s':''}${source?' from '+source:''}.`
    +(loose.length?` Variant guessed for ${loose.length}.`:'')
    +(tonWarn.length?` Check: ${tonWarn.slice(0,2).join('; ')}.`:'')
    +(missed.length?` Not found: ${missed.slice(0,4).join(', ')}${missed.length>4?'…':''}.`:'');
  renderLance(); renderOrders();
  return true;
}

/* Accepts #force= as JSON, base64 JSON, raw CSV, or pipe separated names.
   Optional &rules=classic|as. */
function payloadToList(raw){
  let text=raw;
  try{ text=decodeURIComponent(raw); }catch(_){}
  const asJSON=t=>{
    try{
      const j=JSON.parse(t);
      const arr=Array.isArray(j)?j:(j.force||j.units||j.lance||j.mechs);
      if(Array.isArray(arr)) return {list:arr.map(parseEntry).filter(Boolean),meta:j};
    }catch(_){}
    return null;
  };
  if(isMulXML(text)){
    const m=mulToEntries(text);
    if(m.list.length) return {list:m.list,meta:{},skipped:m.skipped};
  }
  let r=asJSON(text); if(r) return r;
  try{
    const b=atob(raw.replace(/-/g,'+').replace(/_/g,'/'));
    r=asJSON(b); if(r) return r;
    if(/[,\n]/.test(b)) return {list:csvToEntries(b),meta:{}};
  }catch(_){}
  if(/[,\n]/.test(text)) return {list:csvToEntries(text),meta:{}};
  const parts=text.split('|').map(x=>x.trim()).filter(Boolean);
  if(parts.length) return {list:parts.map(p=>({raw:p})),meta:{}};
  return null;
}
function readHandoff(){
  const h=location.hash||'';
  const rm=/[#&]rules=(classic|as|alpha)/i.exec(h);
  if(rm) setRuleset(/^a/i.test(rm[1])?'as':'classic');

  const m=/[#&](?:force|lance)=([^&]+)/.exec(h);
  if(m){
    const r=payloadToList(m[1]);
    if(r&&r.list&&r.list.length) ingest(r.list,r.meta,'the Lance Builder');
  }

  /* The Campaign Tracker sends the mission objective as well. Without it the
     player arrives at a Hold the Line mission and has to retype the objective
     they were just briefed on, and until they do the orders describe a
     straight engagement rather than the mission. */
  const om=/[#&]obj=([^&]+)/.exec(h);
  if(om){
    try{
      const list=JSON.parse(decodeURIComponent(om[1]));
      for(const o of (Array.isArray(list)?list:[list])){
        if(!o) continue;
        /* An objective with a name but no type comes from a campaign saved
           before the field existed. Take it as a generic objective rather than
           dropping it: a named objective with the wrong type is far better
           than none at all. */
        if(!o.type && !o.name) continue;
        objectives.push({ id:objSeq++, type:String(o.type||'destroy').slice(0,20),
                          name:String(o.name||'Mission objective').slice(0,50), reachable:true });
      }
      if(objectives.length) renderOrders();
    }catch(e){ /* malformed objective, carry on without it */ }
  }

  /* The Campaign Tracker sends the player's own lance too, so orders can use
     focus fire and called shots against the machines actually on the table
     rather than a generic opponent. */
  const pm=/[#&]players=([^&]+)/.exec(h);
  if(pm){
    const r=payloadToList(pm[1]);
    if(r&&r.list&&r.list.length){
      let added=0; const lost=[];
      for(const e of r.list){
        const hit=resolveEntry(e);
        /* Say what could not be found. Dropping units silently means a player
           whose catalogue has not loaded sees three of their four 'Mechs and
           has no idea why. */
        if(!hit||!hit[0]||!hit[1]){
          lost.push([e.chassis,e.variant].filter(Boolean).join(' ')||e.raw||'unnamed');
          continue;
        }
        const p=mkPlayer(hit[0],hit[1],e.pilot||'');
        if(Number.isFinite(+e.gun)&&e.gun!==''&&e.gun!=null) p.gun=Math.max(0,Math.min(8,+e.gun));
        if(Number.isFinite(+e.pil)&&e.pil!==''&&e.pil!=null) p.pil=Math.max(0,Math.min(8,+e.pil));
        players.push(p);
        added++;
      }
      if(added||lost.length){
        renderPlayers(); refreshAllOrders();
        const st=document.getElementById('impStatus');
        if(st){
          st.className = lost.length ? 'status warn' : 'status ok';
          st.textContent = `Imported ${added} of your own units from the Campaign Tracker.`
            + (lost.length ? ` Could not find ${lost.length}: ${lost.slice(0,4).join(', ')}`
                + (lost.length>4?'…':'') + '. The full roster may still be loading.' : '');
        }
      }
    }
  }
}

/* ---------- render ---------- */
function ladderHTML(u){
  const v=u.v, clan=(u.tech==='C');
  const pref=preferredBand(v,clan);
  const prof=bandProfile(v,clan);
  const max=Math.max(...prof,0.0001);
  const showNums=(RS==='as');
  let bands='',axis='',marks='';
  for(let i=0;i<4;i++){
    const val=prof[i],h=Math.max(3,Math.round(val/max*24));
    const c=['band',i===pref?'pref':'',i===u.band?'here':'',val<=0?'zero':''].filter(Boolean).join(' ');
    bands+=`<div class="${c}">${showNums?`<div class="bar-n">${val}</div>`:''}<div class="bar" style="height:${h}px"></div></div>`;
    axis+=`<div class="ax"><b>${['S','M','L','E'][i]}</b>${RULES[RS].tick[i]}</div>`;
    marks+= i===u.band&&i===pref ? '<span class="you">◆ here &amp; best</span>'
          : i===u.band ? '<span class="you">▲ here</span>'
          : i===pref  ? '<span class="want">● wants</span>' : '<span></span>';
  }
  return `<div class="ladder">
    <div class="ladder-top"><span class="ladder-t">${showNums?'Damage by range':'Range profile'}</span>
    <span class="ladder-want">${showNums
      ? `${v.d[pref]} dmg at ${BANDS[pref].toLowerCase()}`
      : `Best at ${BANDS[pref].toLowerCase()}`}</span></div>
    <div class="bands">${bands}</div><div class="axis">${axis}</div><div class="mk">${marks}</div></div>`;
}
function vitalsHTML(u){
  const cond=condOf(u);
  if(RS==='as'){
    const ap=Array.from({length:u.v.a},(_,i)=>
      `<button class="pip${i>=u.arm?' gone':''}" data-arm="${u.uid}:${i}" aria-label="Armour ${i+1}"></button>`).join('');
    const sp=Array.from({length:u.v.s},(_,i)=>
      `<button class="pip st${i>=u.str?' gone':''}" data-str="${u.uid}:${i}" aria-label="Structure ${i+1}"></button>`).join('');
    return `<div class="vitals">
      <div class="vit"><span class="vit-l">Arm</span><div class="vit-pips">${ap}</div><span class="vit-n">${u.arm}/${u.v.a}</span></div>
      <div class="vit"><span class="vit-l">Str</span><div class="vit-pips">${sp}</div><span class="vit-n">${u.str}/${u.v.s}</span></div>
      <span class="cond ${cond==='hurt'?'hurt':cond==='crippled'?'crip':''}" style="font-size:9.5px;padding:1px 6px">${CONDLBL[cond]}</span>
    </div>`;
  }
  return `<div class="vitals">
    <div class="seg pill">${[['fresh','Fresh'],['hurt','Damaged'],['crippled','Crippled']].map(([k,l])=>
      `<button data-cond="${u.uid}:${k}" aria-pressed="${cond===k}">${l}</button>`).join('')}</div>
  </div>`;
}
/* Special abilities drive real decisions mid-turn (OVL, IF, ECM, STL), and
   the engine already reads them, so showing a truncated list is worse than
   showing none. Every ability, both tabs. */
function abilPills(u){
  return (u.v.b||'').split(',').filter(Boolean)
    .map(b=>`<span class="pill on">${esc(b.trim())}</span>`).join('');
}
function loadoutHTML(u){
  const wlist=u.v.w||[];
  if(!wlist.length) return '';
  const rows=wlist.map(w=>{
    const m=/^(\d+)x\s+(.+)$/.exec(w);
    return m ? `<div class="wep-row"><span class="wep-n">${m[1]}×</span><span class="wep-name">${m[2]}</span></div>`
              : `<div class="wep-row"><span class="wep-n">1×</span><span class="wep-name">${w}</span></div>`;
  }).join('');
  return `<div class="loadout">
    <div class="loadout-top"><span class="loadout-t">Weapons, roll these</span>
      ${u.v.hs?`<span class="loadout-hs">${u.v.hs}</span>`:''}</div>
    <div class="loadout-list">${rows}</div></div>`;
}
function trackHTML(u){
  const max=HEATMAX();
  const body = RS==='classic'
    ? '<div class="trk-hint">Track hit locations on your paper record sheet. Here you only need to set Fresh, Damaged or Crippled, next to the name above.</div>'
    : '';
  const steps = RS==='classic' ? 10 : 4;
  const hp=Array.from({length:steps},(_,i)=>{
    let on,c;
    if(RS==='classic'){ const lvl=(i+1)*3; on=u.heat>=lvl-2;
      c=!on?'hpip':lvl>=20?'hpip crit':lvl>=14?'hpip warn':'hpip on'; }
    else { on=u.heat>=i+1; c=!on?'hpip':(i+1)>=4?'hpip crit':(i+1)>=3?'hpip warn':'hpip on'; }
    return `<div class="${c}"></div>`;}).join('');
  let fx='';
  if(RS==='classic'){
    /* Total Warfare heat scale, p.159. Movement and to-hit run on separate
       tracks and do NOT share thresholds: movement bites first at 5, to-hit
       not until 8. Effects are not cumulative, the highest band applies, and
       heat never reduces Jumping MP. */
    const mpPen = u.heat>=25?5 : u.heat>=20?4 : u.heat>=15?3 : u.heat>=10?2 : u.heat>=5?1 : 0;
    const toHit = u.heat>=24?4 : u.heat>=17?3 : u.heat>=13?2 : u.heat>=8?1 : 0;
    const shut  = u.heat>=30?'shutdown, automatic' : u.heat>=26?'shutdown on 10+'
                : u.heat>=22?'shutdown on 8+' : u.heat>=18?'shutdown on 6+'
                : u.heat>=14?'shutdown on 4+' : '';
    const ammo  = u.heat>=28?'ammo explosion on 8+' : u.heat>=23?'ammo explosion on 6+'
                : u.heat>=19?'ammo explosion on 4+' : '';
    const bits=[];
    if(toHit) bits.push(`+${toHit} to hit`);
    if(mpPen) bits.push(`−${mpPen} MP walking, jump unaffected`);
    if(shut) bits.push(shut);
    if(ammo) bits.push(ammo);
    fx=bits.join(' · ');
  } else if(u.heat>=4) fx='Shutdown · no move or attack next turn · enemies get −4 to hit it';
  else if(u.heat>0) fx=`+${u.heat} to hit · −${u.heat*2}" ground move · cools to 0 if it does not attack`;
  if(u.veh){
    const mo=Math.min(3,u.motiveHits||0);
    const MOT=['Undamaged','Motive hit, \u22122\" move','Motive hit x2, \u22124\" move','Immobilised, no move, +2 to be hit'];
    return `<div class="track">${body}
      <div class="trk-row"><span class="trk-l">Motive</span>
        <button class="btn ghost sm" data-motive="${u.uid}:-1">\u2212</button>
        <span class="trk-n">${mo}/3</span>
        <button class="btn ghost sm" data-motive="${u.uid}:1">+</button></div>
      <div class="heat-fx">${MOT[mo]}</div>
      <div class="heat-cooled">No heat track. Vehicles carry no heat sinks, so fire everything that reaches.</div>
    ${trackTail(u)}`;
  }
  return `<div class="track">${body}
    <div class="trk-row"><span class="trk-l">Heat</span><div class="hpips">${hp}</div>
      <button class="btn ghost sm" data-heat="${u.uid}:-1">−</button>
      <span class="trk-n">${u.heat}/${max}</span>
      <button class="btn ghost sm" data-heat="${u.uid}:1">+</button></div>
    ${fx?`<div class="heat-fx">${fx}</div>`:''}
    ${u.cooledBy?`<div class="heat-cooled">Cooled ${u.cooledBy} from last turn's dissipation. Nudge it if you vented more or less.</div>`:''}
    ${trackTail(u)}`;
}
/* Condition controls, shared by the heat and motive variants of the track. */
function trackTail(u){
  return `<div class="trk-row" style="margin-top:9px">
      <button class="btn ghost sm" data-crip="${u.uid}">${u.forceCrip?'Undo crippled':'Mark crippled'}</button>
      <button class="btn ghost sm" data-repair="${u.uid}">Reset</button>
    </div></div>`;
}
function renderLance(){
  const el=document.getElementById('lanceList');
  if(!force.length){
    el.innerHTML=`<div class="empty"><div class="eh">No units yet</div>
      <p>Roll a force above, or pick a chassis and variant to build one by hand.</p></div>`;
    return;
  }
  const usingBV=RS==='classic';
  const tot=force.reduce((a,u)=>a+(usingBV?(u.bv??u.v.bv??0):(u.v.pv||0)),0);
  el.innerHTML=`<div class="eyebrow">Opposing force · ${force.length} units · ${tot} ${usingBV?'BV':'PV'}</div>`+force.map(u=>`
    <div class="unit${u.dead?' dead':''}">
      <div class="unit-hd"><div>
        <div class="unit-name">${u.chassis} <span class="unit-var">${u.v.n}</span></div>
        <div class="unit-meta">${u.moveOrder?'Moves #'+u.moveOrder+' · ':''}${u.tons}t ${cls(u.tons)} · ${u.v.r}${moveStr(u.v)?' · '+(RS==='as'?'':'MP ')+moveStr(u.v):''}${RS==='as'?' · TMM '+tmmLabel(u):''} · ${u.tech==='C'?'Clan':'Inner Sphere'}${RS==='classic'?((u.bv??u.v.bv)?' · '+(u.bv??u.v.bv)+' BV':''):(u.v.pv?' · '+u.v.pv+' PV':'')}${u.gun!=null?' · G'+u.gun+(u.pil!=null?'/P'+u.pil:'')+' '+skillName(u.gun):''}${u.veh&&u.motive?' · '+esc(u.motive):''}${u.pilot?' · '+esc(u.pilot):''}${u.background?' · '+esc(u.background):''}</div>
        ${vitalsHTML(u)}
      </div><button class="btn ghost sm" data-del="${u.uid}">Remove</button></div>
      <div class="unit-bd">${ladderHTML(u)}${RS==='classic'?loadoutHTML(u):''}
        <div class="row" style="margin-top:10px">
          ${RS==='classic'?'':(u.v.w||[]).map(w=>`<span class="pill">${esc(w)}</span>`).join('')}
          ${RS==='as'?abilPills(u):''}
        </div></div></div>`).join('');
  el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
    force=force.filter(x=>x.uid!==+b.dataset.del); renderLance(); renderOrders();});
}
/* The player list. Each card exposes just the state the OpFor targets on:
   damage condition and whether it moved (for TMM). Editing any of it
   refreshes the OpFor orders, since target priority can shift. */
function renderPlayers(){
  const el=document.getElementById('playerList');
  if(!el) return;
  if(!players.length){ el.innerHTML=''; return; }
  el.innerHTML=`<div class="eyebrow">Your force · ${players.length} ${players.length===1?'unit':'units'}</div>`
    +players.map(p=>{
    const tmm=RS==='as'?tmmOf(p.v):null;
    const cond=condOf(p);
    return `<div class="punit${p.dead?' dead':''}">
      <div class="unit-hd"><div>
        <div class="unit-name">${p.chassis} <span class="unit-var">${p.v.n}</span>${p.pilot?` <span class="pf-pilot">${esc(p.pilot)}</span>`:''}</div>
        <div class="unit-meta">${p.tons}t ${cls(p.tons)} · ${p.v.r}${moveStr(p.v)?' · '+(RS==='as'?'':'MP ')+moveStr(p.v):''}${RS==='as'?' · TMM '+(p.moved==='still'?'0 (stood still)':tmm.ground+(tmm.jump!=null&&tmm.jump!==tmm.ground?'/'+tmm.jump+'j':'')):''}</div>
      </div><button class="btn ghost sm" data-pdel="${p.uid}">Remove</button></div>
      <div class="punit-ctl">
        <div class="sit"><span class="sit-l">Condition</span>
          <div class="seg pill sm">
            <button data-pcond="${p.uid}:fresh" aria-pressed="${cond==='fresh'}">Fresh</button>
            <button data-pcond="${p.uid}:hurt" aria-pressed="${cond==='hurt'}">Hurt</button>
            <button data-pcond="${p.uid}:crippled" aria-pressed="${cond==='crippled'}">Crippled</button>
          </div></div>
        <div class="sit"><span class="sit-l">This turn</span>
          <div class="seg pill sm">
            <button data-pmoved="${p.uid}:moved" aria-pressed="${p.moved!=='still'}">Moved</button>
            <button data-pmoved="${p.uid}:still" aria-pressed="${p.moved==='still'}">Stood still</button>
          </div></div>
      </div></div>`;
  }).join('');
  el.querySelectorAll('[data-pdel]').forEach(b=>b.onclick=()=>{
    players=players.filter(x=>x.uid!==+b.dataset.pdel); renderPlayers(); refreshAllOrders(); renderOrders();});
  el.querySelectorAll('[data-pcond]').forEach(b=>b.onclick=()=>{
    const [uid,val]=b.dataset.pcond.split(':'); const p=players.find(x=>x.uid==uid);
    if(p){ p.manualCond=val; p.forceCrip=(val==='crippled'); renderPlayers(); refreshAllOrders(); renderOrders(); }});
  el.querySelectorAll('[data-pmoved]').forEach(b=>b.onclick=()=>{
    const [uid,val]=b.dataset.pmoved.split(':'); const p=players.find(x=>x.uid==uid);
    if(p){ p.moved=val; renderPlayers(); refreshAllOrders(); renderOrders(); }});
}
/* Which type the add-form dropdown starts on. It defaulted to the first entry,
   so an imported "Reach and hold" objective sat directly above a dropdown
   reading "Destroy a structure or position" and looked like the objective had
   been set wrongly. Match the most recent objective instead, and label the row
   so it reads as a form for adding another rather than a display of the
   current one. */
let objAddDefault='';
function renderObjectiveBar(){
  if(objectives.length) objAddDefault=objectives[objectives.length-1].type;
  const bar=document.getElementById('objectiveBar');
  if(!bar) return;
  const rows=objectives.map(o=>{
    const t=objType(o.type);
    const off=o.reachable===false;
    return `<div class="obj-row${off?' obj-off':''}">
      <span class="obj-type">${t?esc(t.label):esc(o.type)}</span>
      ${o.name?`<span class="obj-name">${esc(o.name)}</span>`:''}
      <div class="obj-btns">
        <button class="btn ghost sm" data-obj-reach="${o.id}"
          title="Mark whether the lance can act on this objective this turn">
          ${off?'Unreachable this turn':'Reachable'}</button>
        <button class="btn ghost sm" data-obj-del="${o.id}" title="Remove objective">✕</button>
      </div></div>`;
  }).join('');
  bar.innerHTML=`<div class="obj-wrap">
    <div class="obj-hd">
      <span class="obj-hd-l">Mission objectives</span>
      <span class="obj-hd-note">Shared across the OpFor lance. Toggle one off on a turn it cannot be reached.</span>
    </div>
    ${rows||'<div class="obj-empty">No objectives. The lance fights a straight engagement.</div>'}
    <div class="obj-add">
      <span class="obj-add-l">${objectives.length?'Add another':'Add an objective'}</span>
      <select id="objType">${Object.entries(OBJ_TYPES).map(([k,v])=>
        `<option value="${k}"${k===objAddDefault?' selected':''}>${v.label}</option>`).join('')}</select>
      <input id="objName" type="text" placeholder="Name (optional), e.g. comms tower">
      <button class="btn ghost sm" id="objAdd">+ Add</button>
    </div>
  </div>`;
  bar.querySelectorAll('[data-obj-reach]').forEach(b=>b.onclick=()=>{
    const o=objectives.find(x=>x.id==b.dataset.objReach); if(o){o.reachable=(o.reachable===false); refreshAllOrders(); renderOrders();}});
  bar.querySelectorAll('[data-obj-del]').forEach(b=>b.onclick=()=>{
    objectives=objectives.filter(x=>x.id!=b.dataset.objDel); refreshAllOrders(); renderOrders();});
  const add=document.getElementById('objAdd');
  if(add) add.onclick=()=>{
    const type=document.getElementById('objType').value;
    const name=document.getElementById('objName').value.trim().slice(0,50);
    objectives.push({id:objSeq++,type,name,reachable:true});
    refreshAllOrders(); renderOrders();
  };
}
/* A change to the objective set can change every unit's order, so re-roll
   them all against the new state, reusing each unit's stored nerve roll. */
function refreshAllOrders(){
  for(const u of force) if(!u.dead) u.order=generateOrder(u,u.rollVal);
}
/* ---------- target analysis (reads the player force) ----------
   Ranks the player's live units as targets for the OpFor, so the fire
   advice can name a real mech instead of a generic criterion. Three
   pulls, blended: ease of hit (low TMM), the value of finishing a unit
   that is already down, and raw threat (tonnage and role). This is only
   possible because the tool now knows the player's actual mechs. */
function livePlayers(){ return players.filter(p=>!p.dead && condOf(p)!=='crippled-gone'); }
function targetScore(p){
  const cond=condOf(p);
  // ease of hit: lower TMM is better to shoot. Standing still is a gift.
  const tmm = p.moved==='still' ? 0 : (RS==='as' ? tmmOf(p.v).ground : Math.max(0,(p.v.m[0]||0)-3));
  const ease = 6 - Math.min(6,tmm);            // 0..6, higher = easier
  // finish the wounded: a crippled unit is the priority kill, well clear of
  // a merely-hurt one, since it is one hit from gone and trying to escape.
  const wounded = cond==='crippled' ? 12 : cond==='hurt' ? 3 : 0;
  // threat: heavier and harder-hitting units are worth removing
  const threat = (p.tons/20) + (p.v.r==='Juggernaut'||p.v.r==='Brawler'?2:0)
                 + (p.v.r==='Missile Boat'||p.v.r==='Sniper'?1:0);
  return {p, ease, wounded, threat, tmm, cond, total: ease*1.1 + wounded*1.4 + threat};
}
/* The single unit the OpFor lance should concentrate on this turn, plus a
   one-line reason. Null when the player has entered no force. */
function focusTarget(){
  const live=livePlayers();
  if(!live.length) return null;
  const ranked=live.map(targetScore).sort((a,b)=>b.total-a.total);
  const top=ranked[0];
  let reason;
  if(top.cond==='crippled') reason='it is crippled, finish it before it limps away';
  else if(top.cond==='hurt' && top.ease>=4) reason='it is already hurt and easy to hit, put it down';
  else if(top.cond==='hurt') reason='it is already hurt, pile on and finish it';
  else if(top.tmm===0) reason='it stood still, you will not get an easier shot';
  else if(top.ease>=5) reason='it is the easiest target to actually hit';
  else reason='it is the biggest threat on the board';
  return {name:`${top.p.chassis} ${top.p.v.n}${top.p.pilot?' ('+top.p.pilot+')':''}`,
    reason, tmm:top.tmm, cond:top.cond, moved:top.p.moved};
}
/* A called-shot hint: only when a player unit is hurt (not fresh, not yet
   crippled) and reachable, so the advice has real information behind it. */
function calledShot(){
  const hurt=livePlayers().map(targetScore).filter(t=>t.cond==='hurt')
    .sort((a,b)=>b.ease-a.ease)[0];
  if(!hurt) return null;
  return `${hurt.p.chassis} ${hurt.p.v.n} is already carrying damage. If you have the shot, aim for where its armour is already open rather than spreading fresh hits around.`;
}
/* A running-game line at the top of the turn: the OpFor's own shape, the
   objective picture, and where fire is going. Reads only state that already
   exists, so it needs no new input. */
function turnSummary(){
  const live=force.filter(u=>!u.dead);
  if(!live.length) return null;
  const dead=force.length-live.length;
  const parts=[];
  // OpFor condition
  const hurt=live.filter(u=>{const c=condOf(u);return c==='hurt';}).length;
  const crip=live.filter(u=>condOf(u)==='crippled').length;
  const hot=live.filter(u=>RS==='classic'?u.heat>=14:u.heat>=3).length;
  let shape=`${live.length} ${live.length===1?'mech':'mechs'} still up`;
  if(dead) shape+=`, ${dead} down`;
  const flags=[];
  if(crip) flags.push(`${crip} crippled`);
  if(hurt) flags.push(`${hurt} hurt`);
  if(hot) flags.push(`${hot} running hot`);
  if(flags.length) shape+=` (${flags.join(', ')})`;
  parts.push(shape);
  // objective picture
  const act=activeObjectives();
  if(objectives.length){
    const off=objectives.length-act.length;
    let os=`${act.length} of ${objectives.length} ${objectives.length===1?'objective':'objectives'} in reach`;
    if(off) os+=` (${off} out of reach this turn)`;
    parts.push(os);
  }
  // focus
  const ft=focusTarget();
  if(ft) parts.push(`fire on the ${ft.name.replace(/\s*\(.*\)$/,'')}`);
  return parts.join(' · ');
}
function renderOrders(){
  const el=document.getElementById('orderList');
  renderObjectiveBar();
  if(!force.length){
    el.innerHTML=`<div class="empty"><div class="eh">Nothing to command</div>
      <p>Build or roll a force on the Lance tab first.</p></div>`;
    return;
  }
  const ft=focusTarget();
  const cs=calledShot();
  const summary=turnSummary();
  const summaryHTML = summary ? `<div class="turn-summary"><span class="ts-l">Turn ${turn}</span> ${esc(summary)}</div>` : '';
  const focusHTML = ft ? `<div class="focus-fire">
    <div class="ff-l">Concentrate fire</div>
    <div class="ff-main">Whole lance onto <b>${esc(ft.name)}</b> where they can reach it.</div>
    <div class="ff-why">${esc(ft.reason)}.${RS==='as'?` It is TMM ${ft.tmm} to shoot right now.`:''}</div>
    ${cs?`<div class="ff-called">${esc(cs)}</div>`:''}
  </div>` : '';
  el.innerHTML=summaryHTML+focusHTML+force.map(u=>{
    const o=u.order;
    return `<div class="unit${u.dead?' dead':''}">
      <div class="unit-hd"><div>
        <div class="unit-name">${u.chassis} <span class="unit-var">${u.v.n}</span></div>
        <div class="unit-meta">${u.tons}t · ${u.v.r}${moveStr(u.v)?' · '+(RS==='as'?'':'MP ')+moveStr(u.v):''}${RS==='as'?' · TMM '+tmmLabel(u):''}${u.gun!=null?' · G'+u.gun+(u.pil!=null?'/P'+u.pil:'')+' '+skillName(u.gun):''}${u.veh&&u.motive?' · '+esc(u.motive):''}${u.pilot?' · '+esc(u.pilot):''}${u.background?' · '+esc(u.background):''}</div>
        ${vitalsHTML(u)}
        ${turn>1&&u.lastHeadline?`<div class="last-turn">Last turn: ${esc(u.lastHeadline)}</div>`:''}
      </div><div class="hd-btns">
        <button class="btn ghost sm" data-fold="${u.uid}" aria-expanded="${!u.collapsed}"
          title="${u.collapsed?'Show this order':'Hide this order'}">${u.collapsed?'Expand':'Collapse'}</button>
        ${u.dead?'<span class="stamp-tag">Destroyed</span>'
        :`<button class="btn ghost sm" data-kill="${u.uid}">Destroyed</button>`}</div></div>
      ${u.collapsed?`<div class="fold-peek">${o?esc(o.headline):'No order yet'}</div>`:`
      <div class="unit-bd">${ladderHTML(u)}${RS==='classic'?loadoutHTML(u):''}
        ${RS==='as'&&u.v.b?`<div class="row abil-row">${abilPills(u)}</div>`:''}
        <div class="ctl" style="margin-top:10px">
          <div class="ctl-lbl">Range to nearest enemy</div>
          <div class="seg rng">${BANDS.map((b,i)=>
            `<button data-band="${u.uid}:${i}" aria-pressed="${u.band===i}">${b[0]}<small>${RULES[RS].tick[i]}</small></button>`).join('')}</div>
          <div class="sitrow">
            <div class="sit"><span class="sit-l">Moved</span>
              <div class="seg pill"><button data-em="${u.uid}:1" aria-pressed="${u.enemyMoved}">Y</button>
              <button data-em="${u.uid}:0" aria-pressed="${!u.enemyMoved}">N</button></div></div>
            <div class="sit"><span class="sit-l">Prone</span>
              <div class="seg pill"><button data-pr="${u.uid}:1" aria-pressed="${u.prone}">Y</button>
              <button data-pr="${u.uid}:0" aria-pressed="${!u.prone}">N</button></div></div>
            <div class="sit"><span class="sit-l">Flanked</span>
              <div class="seg pill"><button data-fl="${u.uid}:1" aria-pressed="${u.flanked}">Y</button>
              <button data-fl="${u.uid}:0" aria-pressed="${!u.flanked}">N</button></div></div>
            <div class="sit"><span class="sit-l">Pilot</span>
              <select class="persona-sel" data-persona="${u.uid}" aria-label="Pilot temperament">
                ${Object.entries(PERSONA).map(([k,p])=>
                  `<option value="${k}"${u.persona===k?' selected':''}>${p.l}</option>`).join('')}
              </select></div>
          </div>
          <button class="btn grow" data-gen="${u.uid}" style="margin-top:9px">${o?'Re-roll order':'Generate order'}</button>
        </div>
        ${o?`<div class="order">
          <div class="order-w">${o.want||'Order'}</div>
          ${o.objective?`<div class="order-mission">▸ On mission: ${esc(objType(o.objective.type).label)}${o.objective.name?' — '+esc(o.objective.name):''}</div>`:''}
          <div class="order-h">${esc(o.headline)}</div>
          <div class="order-why">${esc(o.why)}</div>
          <div class="phase">
            <div class="phase-l">Movement phase</div>
            <div class="phase-main">${esc(o.steps[0])}</div>
            ${o.steps.length>1?`<ul class="phase-sub">${o.steps.slice(1).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
          </div>
          <div class="phase">
            <div class="phase-l">Weapon attack phase</div>
            <div class="phase-main">${esc(o.fire)}</div>
            <ul class="phase-sub">
              <li><b>Shoot at:</b> ${esc(o.target)}</li>
              ${o.alts.length?`<li>If that is not on the table: ${esc(o.alts.join(', then '))}.</li>`:''}
            </ul>
          </div>
          ${o.notes.length?`<div class="notes">${o.notes.map(n=>`<div class="note">${esc(n)}</div>`).join('')}</div>`:''}
          <div class="roll">2d6 ${o.roll} · role and condition ${o.mod>=0?'+':''}${o.mod} · resolve ${o.score}</div>
        </div>`:''}
        ${trackHTML(u)}
      </div>`}</div>`;}).join('');

  /* Every action rebuilds the whole list, which drops keyboard focus.
     Remember which control was active and put focus back on it.
     Changing heat, damage or range also refreshes any order already on
     screen, reusing the same 2d6 so the pilot's nerve does not change
     just because you ticked a pip. */
  const LIVE=['band','em','pr','fl','heat','arm','str','cond','crip','repair'];
  const bind=(sel,fn)=>el.querySelectorAll(sel).forEach(b=>b.onclick=()=>{
    const key=Object.keys(b.dataset)[0];
    const raw=b.dataset[key];
    const [id,val]=raw.split(':');
    const u=force.find(x=>x.uid===+id); if(!u) return;
    const wasFocused=(document.activeElement===b);
    fn(u,val);
    if(u.order && LIVE.includes(key)){
      u.dmg=condOf(u);
      u.order=generateOrder(u,u.rollVal);
    }
    renderOrders();
    if(wasFocused){
      const again=el.querySelector(`[data-${key}="${raw}"]`);
      if(again) try{ again.focus({preventScroll:true}); }catch(_){}
    }
  });
  bind('[data-band]',(u,v)=>{u.band=+v;});
  bind('[data-em]',  (u,v)=>{u.enemyMoved=v==='1';});
  bind('[data-pr]',  (u,v)=>{u.prone=v==='1';});
  bind('[data-fl]',  (u,v)=>{u.flanked=v==='1';});
  bind('[data-fold]',u=>{u.collapsed=!u.collapsed;});
  bind('[data-heat]',(u,v)=>{u.heat=Math.max(0,Math.min(HEATMAX(),u.heat+ +v));u.cooledBy=0;});
  bind('[data-motive]',(u,v)=>{u.motiveHits=Math.max(0,Math.min(3,(u.motiveHits||0)+ +v));});
  bind('[data-gen]', u=>{u.dmg=condOf(u);u.order=generateOrder(u);u.rollVal=u.order.roll;});
  el.querySelectorAll('[data-persona]').forEach(sel=>sel.onchange=()=>{
    const u=force.find(x=>x.uid===+sel.dataset.persona); if(!u) return;
    u.persona=sel.value;
    if(u.order){ u.dmg=condOf(u); u.order=generateOrder(u,u.rollVal); }
    renderOrders();
    const again=el.querySelector(`[data-persona="${sel.dataset.persona}"]`);
    if(again) try{ again.focus({preventScroll:true}); }catch(_){}
  });
  bind('[data-kill]',u=>{u.dead=true;u.order=null;});
  bind('[data-crip]',u=>{u.forceCrip=!u.forceCrip;});
  bind('[data-repair]',u=>{u.arm=u.v.a;u.str=u.v.s;u.heat=0;u.motiveHits=0;u.forceCrip=false;u.manualCond='fresh';u.cooledBy=0;});
  bind('[data-cond]',(u,v)=>{u.manualCond=v;u.forceCrip=false;});
  bind('[data-arm]', (u,v)=>{const i=+v;u.arm = u.arm>i ? i : i+1;});
  bind('[data-str]', (u,v)=>{const i=+v;u.str = u.str>i ? i : i+1;});
}

/* ---------- setup ---------- */
function buildChassis(){
  const sc=document.getElementById('selChassis');
  const q=(document.getElementById('chassisFind').value||'').trim().toLowerCase();
  /* Match against the alias too, so "timber wolf" finds the Mad Cat. */
  const rows=DB.map((c,i)=>[c,i]).filter(([c])=>
    !q || dualName(c).toLowerCase().includes(q));
  sc.innerHTML = rows.length
    ? rows.map(([c,i])=>`<option value="${i}">${esc(dualName(c))} · ${c.t}t</option>`).join('')
    : '<option value="-1">No chassis matches that</option>';
  sc.onchange=buildVariant; buildVariant();
}
function buildVariant(){
  const i=+document.getElementById('selChassis').value;
  const sv=document.getElementById('selVariant');
  if(!DB[i]){ sv.innerHTML='<option value="-1">—</option>'; return; }
  sv.innerHTML=DB[i].v.map((v,j)=>
    `<option value="${j}">${esc(v.n)} · ${esc(v.r)}${v.e?' · '+esc(v.e):''}</option>`).join('');
}
function setRuleset(r){
  RS=r; BAND_HEX=RULES[r].full;
  document.getElementById('rsClassic').setAttribute('aria-pressed',r==='classic');
  document.getElementById('rsAS').setAttribute('aria-pressed',r==='as');
  document.getElementById('subtitle').textContent='Solo opposing-force controller · '+RULES[r].name;
  force.forEach(u=>{u.order=null;u.heat=Math.min(u.heat,HEATMAX());});
  renderLance(); renderPlayers(); renderOrders();
}
document.getElementById('rsClassic').onclick=()=>setRuleset('classic');
document.getElementById('rsAS').onclick=()=>setRuleset('as');

document.getElementById('genWeight').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  genW=b.dataset.w;
  document.getElementById('genWeight').querySelectorAll('button')
    .forEach(x=>x.setAttribute('aria-pressed',x===b));});
document.getElementById('genSize').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  genN=+b.dataset.n;
  document.getElementById('genSize').querySelectorAll('button')
    .forEach(x=>x.setAttribute('aria-pressed',x===b));});
document.getElementById('btnGen').onclick=()=>rollForce(false);
document.getElementById('btnGenAdd').onclick=()=>rollForce(true);

document.getElementById('btnAdd').onclick=()=>{
  const i=+document.getElementById('selChassis').value;
  const j=+document.getElementById('selVariant').value;
  if(!DB[i]||!DB[i].v[j]) return;      // nothing matched the filter
  force.push(mkUnit(DB[i],DB[i].v[j],document.getElementById('inpPilot').value.trim()));
  document.getElementById('inpPilot').value='';
  /* People add several different chassis in a row, so clear the filter and hand
     the cursor back rather than making them select and delete the last one. */
  const find=document.getElementById('chassisFind');
  find.value=''; buildChassis();
  try{ find.focus({preventScroll:true}); }catch(_){}
  renderLance(); renderOrders();};
document.getElementById('pBtnAdd').onclick=()=>{
  const i=+document.getElementById('pSelChassis').value;
  const j=+document.getElementById('pSelVariant').value;
  if(!DB[i]||!DB[i].v[j]) return;
  players.push(mkPlayer(DB[i],DB[i].v[j],document.getElementById('pInpPilot').value.trim()));
  document.getElementById('pInpPilot').value='';
  const pfind=document.getElementById('pChassisFind');
  pfind.value=''; buildPChassis();
  try{ pfind.focus({preventScroll:true}); }catch(_){}
  renderPlayers(); refreshAllOrders(); renderOrders();};
document.getElementById('btnEndTurn').onclick=()=>{
  turn++; document.getElementById('turnNo').textContent=turn;
  for(const u of force){
    if(u.dead) continue;
    // remember what this unit was told last turn, for continuity on the card
    if(u.order) u.lastHeadline=u.order.headline;
    // heat cools by standing dissipation (AS steps down by 1 on its 0-4 scale)
    const before=u.heat;
    if(RS==='classic') u.heat=Math.max(0, u.heat - dissipation(u.v));
    else u.heat=Math.max(0, u.heat - 1);
    u.cooledBy = before>u.heat ? before-u.heat : 0;
    // band and condition persist (they are position and damage, not events).
    // per-turn situation flags reset: next turn has not happened yet.
    u.enemyMoved=false; u.flanked=false;
    u.order=null; u.rollVal=null;
  }
  // players also get their per-turn "moved" flag reset, damage persists
  for(const p of players) p.moved='moved';
  renderLance(); renderPlayers(); renderOrders();
  window.scrollTo({top:0,behavior:'smooth'});};
/* Names, backgrounds and the temperament each background implies. */
document.getElementById('btnRollPilots').onclick=()=>{
  const live=force.filter(u=>!u.dead);
  if(!live.length) return;
  for(const u of live){
    rollPilot(u,live);
    if(u.order){ u.dmg=condOf(u); u.order=generateOrder(u,u.rollVal); }
  }
  renderLance(); renderOrders();};

/* Generated forces already roll temperaments. This is for hand-built ones,
   where every unit otherwise sits on Balanced because nobody remembers. */
document.getElementById('btnRollPersona').onclick=()=>{
  const live=force.filter(u=>!u.dead);
  if(!live.length) return;
  for(const u of live){
    u.persona=PERSONA_ROLL[Math.floor(Math.random()*PERSONA_ROLL.length)];
    // keep the 2d6, only the modifier changes, so nerve does not silently re-roll
    if(u.order){ u.dmg=condOf(u); u.order=generateOrder(u,u.rollVal); }
  }
  renderLance(); renderOrders();};

/* Movement order within the side, not initiative against the player. Solo
   players roll their own initiative, they just want the OpFor sequenced. */
document.getElementById('btnMoveOrder').onclick=()=>{
  const live=force.filter(u=>!u.dead);
  if(!live.length) return;
  const seq=live.slice();
  for(let i=seq.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [seq[i],seq[j]]=[seq[j],seq[i]];
  }
  seq.forEach((u,i)=>u.moveOrder=i+1);
  for(const u of force) if(u.dead) u.moveOrder=null;
  renderLance(); renderOrders();};

/* A paste box matters as much as the file picker: plenty of people have a force
   as text in a forum post or a chat message, not as a file on disk. */
document.getElementById('btnPaste').onclick=()=>{
  const w=document.getElementById('pasteWrap');
  w.classList.toggle('hide');
  if(!w.classList.contains('hide')) document.getElementById('pasteBox').focus();
};
document.getElementById('btnPasteCancel').onclick=()=>{
  document.getElementById('pasteWrap').classList.add('hide');
  document.getElementById('pasteBox').value='';
};
document.getElementById('btnPasteGo').onclick=()=>{
  const st=document.getElementById('impStatus');
  const text=document.getElementById('pasteBox').value.trim();
  if(!text){ st.className='status warn'; st.textContent='Nothing pasted yet.'; return; }
  let list=null,meta={},skipped=[];
  if(isMulXML(text)){
    const m=mulToEntries(text);
    if(!m.list.length){ st.className='status warn';
      st.textContent=m.err||'No BattleMechs found in that .mul data.'; return; }
    list=m.list; skipped=m.skipped||[];
  } else {
    const r=payloadToList(text);
    if(!r||!r.list||!r.list.length){ st.className='status warn';
      st.textContent='Could not read that. Try a .mul file, CSV, JSON, or one unit per line.'; return; }
    list=r.list; meta=r.meta||{};
  }
  ingest(list,meta,'a pasted force');
  document.getElementById('pasteWrap').classList.add('hide');
  document.getElementById('pasteBox').value='';
  if(skipped.length){ st.className='status warn';
    st.textContent='Skipped '+skipped.length+' non-\u2019Mech unit'+(skipped.length===1?'':'s')+'.'; }
};

document.getElementById('btnClear').onclick=()=>{
  if(force.length&&!confirm('Remove every unit from the force?')) return;
  force=[];turn=1;objectives=[];players=[];document.getElementById('turnNo').textContent=1;
  try{ localStorage.removeItem(SESSION_KEY); }catch(_){}
  document.getElementById('impStatus').textContent='';
  renderLance(); renderPlayers(); renderOrders();};
document.getElementById('btnExport').onclick=()=>{
  if(!force.length) return;
  const payload={tool:'opfor-command',version:2,ruleset:RS,turn,
    force:force.map(u=>({chassis:u.chassis,variant:u.v.n,pilot:u.pilot,
      background:u.background,persona:u.persona,clanPilot:u.clanPilot,
      gun:u.gun,pil:u.pil,bv:u.bv,adj:u.adj,
      heat:u.heat,armour:u.arm,structure:u.str,dead:u.dead}))};
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,1)],{type:'application/json'}));
  a.download='opfor-force.json'; a.click(); URL.revokeObjectURL(a.href);};
document.getElementById('btnExportCsv').onclick=()=>{
  if(!force.length) return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([forceToCSV()],{type:'text/csv'}));
  a.download='opfor-force.csv'; a.click(); URL.revokeObjectURL(a.href);};
document.getElementById('btnImport').onclick=()=>document.getElementById('fileIn').click();

/* tolerant importer: accepts this tool's export, or a list of units from
   another builder, as objects or plain "Chassis Variant" strings. */

/* ---------------- MegaMek .mul import ----------------
   .mul is the interchange format of the BattleTech tool ecosystem: MegaMek and
   MegaMekLab both read and write it, and our own Lance Builder exports it. Any
   force a player has built anywhere can therefore be played against here.
   Parsed with DOMParser rather than regex so entity attributes in any order,
   self-closing tags and XML entities all behave. Note this is NOT the Master
   Unit List website, despite the shared three letters. */
function isMulXML(text){
  return /^\s*(<\?xml|<!--|<unit\b|<record\b|<entities\b)/i.test(text)
      && /<entity\b/i.test(text);
}
function mulToEntries(text){
  let doc;
  try{ doc=new DOMParser().parseFromString(text,'application/xml'); }
  catch(_){ return {list:[],err:'That file could not be read as XML.'}; }
  if(doc.getElementsByTagName('parsererror').length)
    return {list:[],err:'That .mul file is malformed XML.'};
  const ents=Array.from(doc.getElementsByTagName('entity'));
  if(!ents.length) return {list:[],err:'No entity elements found in that .mul file.'};
  const list=[],skipped=[];
  for(const en of ents){
    /* MegaMek writes non-'Mech units into the same file. We only field 'Mechs,
       so name what was dropped rather than silently losing it. */
    const type=(en.getAttribute('type')||'').trim();
    /* Vehicles are playable now, so keep them. Everything else (infantry,
       aerospace, battle armour) still has no order model here and is named
       rather than silently dropped. */
    if(type && !/^(mek|mech|biped|quad|tripod|lam|tank|vtol|hover|wheel|track|naval|vehicle|support)/i.test(type)){
      skipped.push((en.getAttribute('chassis')||'unnamed')+' ('+type+')');
      continue;
    }
    const chassis=(en.getAttribute('chassis')||'').trim();
    const model=(en.getAttribute('model')||'').trim();
    if(!chassis && !model) continue;
    const p=en.getElementsByTagName('pilot')[0];
    let pilot='', gun=null, pil=null;
    if(p){
      const nm=(p.getAttribute('name')||'').trim();
      const nick=(p.getAttribute('nick')||'').trim();
      pilot = nick ? (nm ? nm+' "'+nick+'"' : '"'+nick+'"') : nm;
      const g=parseInt(p.getAttribute('gunnery'),10);
      const q=parseInt(p.getAttribute('piloting'),10);
      if(Number.isFinite(g)) gun=g;
      if(Number.isFinite(q)) pil=q;
    }
    const e={chassis:chassis||model, variant:chassis?model:''};
    if(pilot) e.pilot=unguard(pilot);
    if(gun!=null) e.gun=gun;
    if(pil!=null) e.pil=pil;
    list.push(e);
  }
  return {list,skipped};
}

function parseEntry(e){
  if(typeof e==='string') return {raw:e};
  if(e&&typeof e==='object'){
    const chassis=e.chassis||e.Chassis||e.mech||e.model||'';
    const variant=e.variant||e.Variant||e.code||e.designation||'';
    const extra={pilot:unguard(e.pilot||e.callsign||''),
      heat:e.heat,armour:e.armour??e.armor,structure:e.structure,
      gun:e.gun??e.gunnery,pil:e.pil??e.piloting,
      bv:e.bv??e.baseValue,adj:e.adj??e.adjustedValue,
      condition:e.condition};
    if(!chassis&&e.name) return Object.assign({raw:String(e.name)},extra);
    return Object.assign({chassis:String(chassis),variant:String(variant||'')},extra);
  }
  return null;
}
function resolveEntry(e){
  if(e.raw!==undefined){const sp=splitName(e.raw);
    return sp?resolveUnit(sp.c.c,sp.variant):null;}
  return e.chassis?resolveUnit(e.chassis,e.variant):null;
}

document.getElementById('fileIn').onchange=ev=>{
  const f=ev.target.files[0]; if(!f) return;
  const st=document.getElementById('impStatus');
  const rd=new FileReader();
  rd.onload=()=>{
    const text=String(rd.result||'').trim();
    /* .mul is checked first: it is XML, so the CSV heuristic below would
       otherwise claim it and produce a roster of nonsense rows. */
    if(/\.mul$/i.test(f.name)||isMulXML(text)){
      const m=mulToEntries(text);
      if(!m.list.length){ st.className='status warn';
        st.textContent=m.err||'No BattleMechs found in that .mul file.'; return; }
      ingest(m.list,{},'a MegaMek .mul file');
      if(m.skipped&&m.skipped.length){
        st.className='status warn';
        st.textContent='Imported '+m.list.length+" 'Mech"+(m.list.length===1?'':'s')
          +'. Skipped '+m.skipped.length+' non-\u2019Mech unit'+(m.skipped.length===1?'':'s')
          +': '+m.skipped.slice(0,4).join(', ')+(m.skipped.length>4?'\u2026':'')+'.';
      }
      ev.target.value=''; return;
    }
    const isCSV=/\.csv$/i.test(f.name)||!/^[[{]/.test(text);
    // Lance Builder names its files lance_classic_… / lance_alpha_…
    if(/alpha/i.test(f.name)) setRuleset('as');
    else if(/classic/i.test(f.name)) setRuleset('classic');
    let list=null,meta={};
    if(isCSV){
      list=csvToEntries(text);
      if(!list.length){ st.className='status warn';
        st.textContent='No rows found. A CSV needs a name or chassis column, or one unit per line.'; return; }
    } else {
      let jj; try{ jj=JSON.parse(text); }
      catch(_){ st.className='status warn'; st.textContent='That file is not valid JSON or CSV.'; return; }
      const arr=Array.isArray(jj)?jj:(jj.force||jj.units||jj.lance||jj.mechs);
      if(!Array.isArray(arr)){ st.className='status warn';
        st.textContent='No unit list found. Expected an array, or an object with force, units, lance or mechs.'; return; }
      list=arr.map(parseEntry).filter(Boolean); meta=jj;
    }
    ingest(list,meta,isCSV?'CSV':'JSON');
  };
  rd.readAsText(f); ev.target.value='';
};
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',x===t));
  document.getElementById('pane-lance').classList.toggle('hide',t.dataset.tab!=='lance');
  document.getElementById('pane-orders').classList.toggle('hide',t.dataset.tab!=='orders');});

/* ---------------- Session persistence ----------------
   This tool used to keep nothing at all. One accidental refresh, one
   back-swipe, one phone call part-way through a game and the whole opposing
   force, the turn count and every point of damage were gone, with no way
   back. Everything else in the suite saved itself; this did not.

   The snapshot deliberately stores chassis and variant names rather than the
   catalogue objects, so it stays valid when mechs.json is updated: on restore
   each unit is resolved through the same resolveUnit() the importers use, and
   anything that no longer exists is skipped rather than throwing. */
const SESSION_KEY = 'btOpforSession';
const SESSION_V = 3;
let restoring = false;
/* The render wrappers below are installed as soon as this script runs, but
   the page renders its empty state before the catalogue has loaded and
   before restoreSession() gets a chance. Without this gate that first empty
   render saved an empty snapshot over the real one, so a reload always came
   back to a blank force. Nothing is written until the restore has had its
   turn. */
let sessionReady = false;

function snapshot(){
  return {
    v: SESSION_V, ruleset: RS, turn, genW, genN,
    objectives, objSeq,
    force: force.map(u => ({
      chassis:u.chassis, variant:u.v.n, pilot:u.pilot,
      background:u.background, persona:u.persona, clanPilot:u.clanPilot,
      gun:u.gun, pil:u.pil, bv:u.bv, adj:u.adj,
      heat:u.heat, arm:u.arm, str:u.str, band:u.band,
      dead:u.dead, prone:u.prone, motiveHits:u.motiveHits,
      moveOrder:u.moveOrder, manualCond:u.manualCond, forceCrip:u.forceCrip,
      collapsed:u.collapsed, lastHeadline:u.lastHeadline
    })),
    players: players.map(p => ({
      chassis:p.chassis, variant:p.v.n, pilot:p.pilot,
      arm:p.arm, str:p.str, manualCond:p.manualCond,
      forceCrip:p.forceCrip, moved:p.moved, dead:p.dead
    }))
  };
}

function saveSession(){
  if(restoring || !sessionReady) return;
  try{
    if(!force.length && !players.length && !objectives.length){
      localStorage.removeItem(SESSION_KEY);
      return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(snapshot()));
  }catch(e){ /* private mode or full storage: nothing useful to say here */ }
}

/* Saving runs off a microtask so a single action that calls two or three
   render functions only writes once. */
let savePending = false;
function queueSave(){
  if(restoring || !sessionReady || savePending) return;
  savePending = true;
  Promise.resolve().then(()=>{ savePending = false; saveSession(); });
}

const num = x => Number.isFinite(x) ? x : null;
function clampInt(val, lo, hi, dflt){
  const n = Number(val);
  if(!Number.isFinite(n)) return dflt;
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

function restoreSession(){
  let snap = null;
  try{ snap = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
  catch(e){ snap = null; }
  if(!snap || snap.v !== SESSION_V || !Array.isArray(snap.force)) return false;

  restoring = true;
  try{
    if(snap.ruleset === 'classic' || snap.ruleset === 'as') setRuleset(snap.ruleset);
    force = []; players = [];

    for(const e of snap.force){
      const hit = e && e.chassis ? resolveUnit(e.chassis, e.variant) : null;
      if(!hit) continue;                       // dropped from the catalogue
      const [c, v] = hit;
      const u = mkUnit(c, v, {
        pilot:e.pilot, gun:num(e.gun), pil:num(e.pil),
        bv:num(e.bv), adj:num(e.adj),
        background:e.background, persona:e.persona, clanPilot:e.clanPilot
      });
      u.heat       = clampInt(e.heat, 0, HEATMAX(), 0);
      u.arm        = clampInt(e.arm, 0, v.a, v.a);
      u.str        = clampInt(e.str, 0, v.s, v.s);
      u.band       = clampInt(e.band, 0, 3, 2);
      u.motiveHits = clampInt(e.motiveHits, 0, 4, 0);
      u.moveOrder  = Number.isFinite(e.moveOrder) ? e.moveOrder : null;
      u.dead       = !!e.dead;
      u.prone      = !!e.prone;
      u.forceCrip  = !!e.forceCrip;
      u.collapsed  = !!e.collapsed;
      if(typeof e.manualCond === 'string') u.manualCond = e.manualCond;
      if(typeof e.lastHeadline === 'string') u.lastHeadline = e.lastHeadline;
      force.push(u);
    }

    for(const e of (Array.isArray(snap.players) ? snap.players : [])){
      const hit = e && e.chassis ? resolveUnit(e.chassis, e.variant) : null;
      if(!hit) continue;
      const [c, v] = hit;
      const p = mkPlayer(c, v, e.pilot);
      p.arm       = clampInt(e.arm, 0, v.a, v.a);
      p.str       = clampInt(e.str, 0, v.s, v.s);
      p.forceCrip = !!e.forceCrip;
      p.dead      = !!e.dead;
      if(typeof e.manualCond === 'string') p.manualCond = e.manualCond;
      if(typeof e.moved === 'string') p.moved = e.moved;
      players.push(p);
    }

    if(Array.isArray(snap.objectives)) objectives = snap.objectives;
    if(Number.isFinite(snap.objSeq)) objSeq = snap.objSeq;
    turn = clampInt(snap.turn, 1, 999, 1);
    if(typeof snap.genW === 'string') genW = snap.genW;
    if(Number.isFinite(snap.genN)) genN = snap.genN;

    const turnEl = document.getElementById('turnNo');
    if(turnEl) turnEl.textContent = turn;
  }catch(e){
    // A corrupt snapshot must never brick the page. Drop it and start clean.
    console.error('Could not restore the saved session:', e);
    try{ localStorage.removeItem(SESSION_KEY); }catch(_){}
    force = []; players = []; objectives = [];
    restoring = false;
    return false;
  }
  restoring = false;

  if(!force.length && !players.length) return false;

  /* Orders are derived from state, not part of it, so regenerate rather
     than store them. */
  if(typeof refreshAllOrders === 'function') refreshAllOrders();
  renderLance(); renderPlayers(); renderOrders();

  const st = document.getElementById('impStatus');
  if(st){
    st.className = 'status ok';
    st.textContent = 'Picked your game back up at turn ' + turn + '.';
  }
  return true;
}

/* Every mutation in this tool finishes by re-rendering, so wrapping the three
   render functions catches all of them without touching 60 call sites. */
(function persistOnRender(){
  const wrap = fn => function(){ const r = fn.apply(this, arguments); queueSave(); return r; };
  renderLance = wrap(renderLance);
  renderPlayers = wrap(renderPlayers);
  renderOrders = wrap(renderOrders);
})();

setRuleset('classic');
loadData();
window.addEventListener('hashchange',readHandoff);
