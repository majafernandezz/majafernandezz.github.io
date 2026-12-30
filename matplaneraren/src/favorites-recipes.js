// 50 självständiga vardagsfavoriter. Egna receptförslag, ej provlagade.
// Alla mängder är per portion; priser och näringsvärden är uppskattningar.
const p=(name,size,price,kcal,group='Skafferi',allergens=[],unit='g')=>({name,size,price,kcalPerUnit:kcal/(unit==='st'?1:100),group,allergens,unit});
export const favoritesProducts={
 freshMussels:p('Färska blåmusslor med skal',1000,7990,35,'Kött, fisk & vegetariskt',['Skaldjur','Blötdjur']),
 beefSteak:p('Ryggbiff, benfri',500,12990,150,'Kött, fisk & vegetariskt'),
 sidePork:p('Sidfläsk i skivor',400,4990,300,'Kött, fisk & vegetariskt'),
 porkMince:p('Fläskfärs',500,5490,240,'Kött, fisk & vegetariskt'),
 cookedBeets:p('Kokta rödbetor',500,2490,45,'Frukt & grönt'),
 rosemary:p('Torkad rosmarin',20,1990,330),
 sundried:p('Soltorkade tomater, avrunna',200,2990,210),
 ricotta:p('Ricotta',250,2990,170,'Mejeri & ägg',['Mjölk']),
 tortellini:p('Färsk tortellini med ost',250,3490,280,'Kylvaror',['Gluten','Ägg','Mjölk']),
 riceNoodles:p('Risnudlar',250,2490,350),
 ricePaper:p('Rispapper',200,2990,340),
 goatCheese:p('Chèvre',180,3490,300,'Mejeri & ägg',['Mjölk']),
 rocket:p('Rucola',65,1990,25,'Frukt & grönt'),
 mango:p('Fryst mango',250,2490,60,'Frys'),
 bamboo:p('Bambuskott, avrunna',140,1490,25),
 ribs:p('Revbensspjäll med ben',1000,8990,190,'Kött, fisk & vegetariskt'),
 bbqSauce:p('BBQ-sås',250,2490,150,'Skafferi',['Senap']),
 whitewine:p('Alkoholfritt vitt matlagningsvin',250,2490,20,'Skafferi',['Sulfit'],'ml'),
 sage:p('Färsk salvia',20,1990,50,'Frukt & grönt'),
 thaiBasil:p('Thaibasilika',20,2490,25,'Frukt & grönt'),
 oysterSauce:p('Ostronsås',150,2490,110,'Skafferi',['Blötdjur','Soja','Gluten'],'ml'),
}
const rows=[];
const part=(name,ingredients)=>({name,ingredients});
function d(id,name,cuisine,type,time,active,components,steps,opts={}){
 const groups=[...components,part('Salt och peppar',{salt:.4,blackpepper:.1})];
 const ingredients={};for(const group of groups)for(const [id,q]of Object.entries(group.ingredients))ingredients[id]=(ingredients[id]??0)+q;
 rows.push({id:`favorite-${id}`,name,cuisine,type,time,active,components:groups,ingredients,steps,mood:'comfort',lunchbox:true,easy:false,...opts});
}

d('marry-me','Marry me chicken med ris','Italienskt','kycklingrätt',35,25,[
 part('Kyckling och sås',{chicken:170,sundried:25,garlic:3,cream:70,parmesan:15,stock:1,oil:5,thyme:.4}),part('Ris och grönt',{rice:70,spinach:50})],
 ['Koka riset enligt förpackningen. Dela kycklingen till två tunna filéer per portion och torka ytan.','Bryn kycklingen i oljan 2 minuter per sida och lägg åt sidan. Hacka vitlök och soltorkade tomater och fräs kort i samma panna.','Tillsätt grädde, buljongpulver, timjan och 60 ml vatten per portion. Lägg tillbaka kycklingen och sjud varsamt i cirka 10 minuter tills minst 70 °C i mitten.','Rör ner finriven parmesan och spenat. Låt spenaten mjukna, smaka av och servera med riset.'],{easy:true});

d('butter-chicken','Butter chicken med basmatiris','Indiskt','kycklingrätt',45,30,[
 part('Kyckling och tomatsås',{chicken:170,yogurt:40,butter:12,onion:50,garlic:3,ginger:6,garam:2,paprikaPowder:1,tomatoPaste:15,tomatoes:150,cream:50}),part('Basmatiris',{rice:70})],
 ['Koka basmatiriset enligt förpackningen. Blanda kycklingbitar med yoghurt, garam masala och paprikapulver medan löken hackas.','Fräs lök i smöret på medelvärme i 5 minuter. Tillsätt vitlök, ingefära och tomatpuré och fräs 1 minut.','Tillsätt tomater och 50 ml vatten per portion. Sjud 10 minuter och mixa såsen slät med stavmixer i kastrullen.','Lägg kycklingen och all yoghurt i såsen. Sjud cirka 12 minuter, rör ner grädden och kontrollera att största kycklingbiten är minst 70 °C. Smaka av och servera med ris.']);

d('crispy-chicken','Krispig kycklingburgare med coleslaw','Amerikanskt','burgare',35,30,[
 part('Panerad kyckling',{chicken:160,flour:15,egg:.5,breadcrumbs:25,oil:15,paprikaPowder:1}),part('Coleslaw',{cabbage:90,carrot:35,yogurt:35,mayo:12,mustard:4,vinegar:5}),part('Bröd och tillbehör',{burgerbun:1,pickles:20,lettuce:20})],
 ['Finstrimla kålen och riv moroten. Massera kålen med lite salt och blanda med morot, yoghurt, majonnäs, senap och vinäger.','Dela kycklingen på längden och banka till cirka 1 cm tjocklek. Vänd i paprikakryddat mjöl, uppvispat ägg och sist ströbröd.','Stek i oljan på medelvärme cirka 4–5 minuter per sida. Kontrollera minst 70 °C i mitten; sänk värmen om paneringen mörknar snabbt.','Rosta brödet och fyll med sallad, kyckling, gurka och lite coleslaw. Servera resten av coleslawen bredvid.'],{lunchbox:false});

d('chicken-parmesan','Chicken parmesan med spaghetti','Italienskt','kycklingrätt',45,30,[
 part('Panerad kyckling',{chicken:160,flour:10,egg:.4,breadcrumbs:20,oil:10}),part('Tomatsås och osttäcke',{tomatoes:180,garlic:3,oregano:.5,mozzarella:45,parmesan:10}),part('Spaghetti',{pasta:75})],
 ['Sätt ugnen på 225 °C. Sjud tomater, pressad vitlök och oregano i 10 minuter i en liten kastrull och smaka av.','Banka kycklingen till cirka 1 cm tjocklek. Vänd först i mjöl, sedan ägg och sist ströbröd. Bryn i oljan cirka 2 minuter per sida.','Lägg i en ugnsform, skeda över såsen och toppa med mozzarella och parmesan. Baka 12–15 minuter tills kycklingen är minst 70 °C i mitten.','Koka spaghettin enligt förpackningen under tiden. Servera direkt med kycklingen och såsen från formen.']);

d('teriyaki','Teriyakikyckling med ris och broccoli','Japanskt','kycklingrätt',30,25,[
 part('Kyckling och teriyakisås',{chicken:170,soy:15,honey:12,ricevinegar:8,ginger:5,garlic:3,cornstarch:3,oil:5}),part('Ris och topping',{rice:70,broccoli:150,sesame:3,springonion:15})],
 ['Koka riset och ånga eller koka broccolin tills den är nätt och jämnt mjuk.','Blanda soja, honung, risvinäger, riven ingefära, pressad vitlök och 40 ml vatten per portion. Rör ut stärkelsen i lite separat kallt vatten.','Skär kycklingen i jämnstora bitar och stek i oljan tills genomstekt, minst 70 °C i mitten. Häll i såsen och koka upp.','Rör ner stärkelsevattnet lite i taget tills såsen precis täcker kycklingen. Servera med ris, broccoli, sesam och skivad salladslök.'],{easy:true});

d('pad-krapao','Pad krapao med kycklingfärs och stekt ägg','Thailändskt','wok',25,20,[
 part('Kyckling med basilika',{chicken:150,garlic:4,chili:.4,greenbeans:80,soy:8,oysterSauce:12,fishsauce:4,sugar:3,thaiBasil:8,oil:5}),part('Ris och ägg',{rice:70,egg:1,oil:5})],
 ['Koka riset. Finhacka kycklingen mycket smått med kniv, eller använd motsvarande mängd kycklingfärs. Skär bönorna i korta bitar.','Blanda soja, ostronsås, fisksås, socker och 20 ml vatten per portion. Fräs hackad vitlök och chili i oljan under Kyckling med basilika i 20 sekunder.','Tillsätt kyckling och bönor och stek 5–7 minuter tills kycklingen är helt genomstekt, minst 70 °C. Häll över såsen och låt koka in kort.','Stek ägget i oljan under Ris och ägg tills vitan stelnat. Vänd ner basilikan i kycklingen efter att pannan tagits från värmen och servera med ris och ägg.']);

d('biffstroganoff','Biff stroganoff med tagliatelle','Nordiskt','kötträtt',35,30,[
 part('Biff stroganoff',{beefslice:170,mushroom:100,onion:50,butter:8,tomatoPaste:15,mustard:5,cream:60,sourcream:40,paprikaPowder:1}),part('Tagliatelle och gurka',{pasta:80,pickles:30,parsley:4})],
 ['Koka tagliatelle enligt förpackningen. Skär köttet tvärs över fibrerna i tunna strimlor.','Bryn köttet snabbt i hälften av smöret i en het panna, i små omgångar. Lägg åt sidan.','Stek skivad svamp och lök i resten av smöret. Rör ner tomatpuré och paprika, sedan grädde, senap och 40 ml vatten per portion. Sjud 5 minuter.','Sänk värmen, rör ner crème fraiche och kött och värm precis igenom. Servera med pasta, hackad persilja och saltgurka.']);

d('biff-rydberg','Biff Rydberg med senapskräm','Nordiskt','husmanskost',45,35,[
 part('Biff och lök',{beefSteak:170,onion:90,butter:10}),part('Stekt potatis',{potato:280,oil:10}),part('Senapskräm',{sourcream:50,mustard:10,parsley:5})],
 ['Skala potatisen och skär i 1 cm stora tärningar. Skölj bort stärkelsen och torka noga i en ren kökshandduk.','Stek potatisen i oljan på medelvärme cirka 20–25 minuter tills mjuk och gyllene. Vänd regelbundet.','Tärna köttet och hacka löken. Stek löken mjuk i hälften av smöret och lägg åt sidan. Bryn köttet snabbt i resterande smör i het panna.','Rör ihop crème fraiche och senap. Servera kött, lök och potatis i separata strängar på tallriken med krämen och persiljan.']);

d('minutbiff','Minutbiff med vitlökssmör och ugnspommes','Nordiskt','kötträtt',45,20,[
 part('Minutbiff',{beefslice:170,oil:5}),part('Ugnspommes',{potato:280,oil:10,paprikaPowder:1}),part('Vitlökssmör och grönt',{butter:15,garlic:3,parsley:4,greenbeans:120})],
 ['Sätt ugnen på 225 °C. Skär potatisen i smala stavar, torka och blanda med olja och paprika under Ugnspommes. Rosta 30–35 minuter och vänd efter halva tiden.','Rör mjukt smör med pressad vitlök och hackad persilja. Koka bönorna i cirka 4 minuter.','Torka de tunna biffskivorna. Hetta upp oljan i en panna och stek köttet cirka 30–60 sekunder per sida, beroende på tjocklek.','Låt köttet vila ett par minuter. Servera med pommes, bönor och vitlökssmöret ovanpå köttet.'],{lunchbox:false});

d('tacopaj','Tacopaj med tomatsallad','Mexikanskt','paj',70,30,[
 part('Pajskal',{flour:65,butter:25,yogurt:15}),part('Tacofyllning',{beef:130,onion:40,tomatoPaste:10,cumin:1,paprikaPowder:1,chili:.2,oil:4}),part('Krämigt osttäcke',{sourcream:60,cheese:30,egg:.5}),part('Tomatsallad',{freshTomato:100,lettuce:30,vinegar:4})],
 ['Sätt ugnen på 200 °C. Nyp ihop mjöl och smör, arbeta in yoghurten och vid behov lite kallt vatten. Tryck ut tunt i pajform och kyl 15 minuter. Nagga och förgrädda 10 minuter.','Bryn färs och hackad lök i oljan tills färsen är genomstekt. Rör ner tomatpuré, kryddor och 30 ml vatten per portion och sjud tills fyllningen är ganska torr.','Fördela färsen i skalet. Blanda crème fraiche, ägg och ost och bred över. Grädda cirka 25 minuter tills äggtäcket stelnat.','Låt pajen vila 5 minuter. Skär tomat och sallad och vänd med vinäger. Servera bredvid pajen.']);

d('kaldolmar','Kåldolmar med potatis och lingon','Nordiskt','husmanskost',95,40,[
 part('Kåldolmar',{cabbage:250,beef:140,rice:20,onion:30,milk:40,egg:.3,butter:8,syrup:8,stock:1}),part('Potatis och lingon',{potato:220,lingon:25})],
 ['Koka riset enligt förpackningen och låt svalna något. Sätt ugnen på 200 °C. Lossa stora kålblad och förväll i kokande vatten 3–5 minuter tills böjliga. Skär bort den grövsta bladnerven.','Blanda färs med ris, finriven lök, mjölk och ägg. Fördela fyllningen på bladen, vik in sidorna och rulla till dolmar.','Lägg med skarven ner i smord form. Pensla med smält smör och sirap. Häll på buljongpulver blandat med 80 ml vatten per portion.','Baka 40–50 minuter tills fyllningen är helt genomstekt, minst 70 °C. Ös med skyn ett par gånger och täck med folie om kålen blir för mörk. Koka potatisen och servera med dolmar, sky och lingon.']);

d('pulled-pork','Pulled pork i brioche med kålsallad','Amerikanskt','burgare',270,30,[
 part('Pulled pork',{porkShoulder:220,onion:50,garlic:3,smokedpaprika:1,bbqSauce:35,vinegar:8}),part('Kålsallad och bröd',{cabbage:100,carrot:40,yogurt:40,mayo:10,burgerbun:1,pickles:20})],
 ['Sätt ugnen på 150 °C. Lägg köttet i en liten gryta med lock som tål ugn, på en bädd av skivad lök och vitlök. Gnid in paprika, lite salt och peppar.','Blanda BBQ-sås, vinäger och 80 ml vatten per portion och häll runt köttet. Tillaga under tätt lock cirka 4 timmar tills köttet lätt går att dra isär. Kontrollera vätskan någon gång.','Strimla kålen, riv moroten och blanda med yoghurt och majonnäs. Förvara kallt tills servering.','Dra isär köttet med två gafflar och blanda med lagom mycket sky. Fyll rostade briochebröd med kött, kålsallad och gurka.'],{lunchbox:false});

d('bbq-ribs','BBQ-revben med rostad sötpotatis','Amerikanskt','kötträtt',170,25,[
 part('Revben och glaze',{ribs:400,bbqSauce:35,smokedpaprika:1,garlic:3,vinegar:6}),part('Sötpotatis och kålsallad',{sweetpotato:220,oil:8,cabbage:100,yogurt:40,mustard:5})],
 ['Sätt ugnen på 150 °C. Gnid revbenen med pressad vitlök, rökt paprika, salt och peppar. Lägg i form med 50 ml vatten per portion och täck tätt med folie.','Baka cirka 2 timmar tills köttet är mört och genomstekt. Blanda BBQ-sås med vinäger till glaze.','Höj ugnen till 225 °C. Skär sötpotatisen i klyftor, blanda med oljan och rosta på separat plåt cirka 25 minuter. Pensla revbenen med glaze och låt dem få färg utan folie sista 10–15 minuterna.','Strimla kålen och blanda med yoghurt och senap. Servera med revbenen och sötpotatisen. Mängden revben inkluderar ben; köp inte samma vikt som benfritt kött.']);

d('biff-bambu','Biff med bambuskott och ris','Kinesiskt','wok',30,25,[
 part('Biffwok',{beefslice:170,bamboo:80,mushroom:80,ginger:5,garlic:3,soy:12,oysterSauce:12,cornstarch:4,sugar:2,oil:8}),part('Ris',{rice:75})],
 ['Koka riset. Strimla köttet tunt tvärs över fibrerna och blanda med hälften av majsstärkelsen och 1 tsk vatten per portion.','Blanda soja, ostronsås, socker, resterande stärkelse och 60 ml kallt vatten per portion. Skiva svampen och låt bambuskotten rinna av.','Bryn köttet snabbt i hälften av oljan i en het panna och lägg åt sidan. Stek svamp i resten av oljan, tillsätt vitlök, ingefära och bambuskott och stek 1 minut.','Häll i såsen och koka upp under omrörning tills den tjocknar. Vänd ner köttet och värm igenom kort. Servera genast med ris.']);

d('flask-loksas','Stekt fläsk med löksås och potatis','Nordiskt','husmanskost',35,25,[
 part('Stekt fläsk',{sidePork:170,butter:4}),part('Löksås',{onion:110,butter:8,flour:8,milk:140,cream:25}),part('Kokt potatis',{potato:250})],
 ['Koka potatisen mjuk. Skiva löken tunt och stek mjuk på medellåg värme i smöret under Löksås cirka 10 minuter.','Pudra löken med mjöl och rör om. Späd med mjölken lite i taget och tillsätt grädden. Sjud under omrörning i 5 minuter.','Skär fläsket i tunna skivor och stek i smöret under Stekt fläsk tills gyllene och genomstekt. Använd gärna sidfläsk; saltmängden anpassas efter om det är rimmat.','Smaka av såsen med peppar och försiktigt med salt. Servera fläsk, löksås och potatis direkt.']);

d('fisktacos','Krispiga fisktacos med kålsallad','Mexikanskt','tacos',35,30,[
 part('Panerad fisk',{cod:160,flour:10,egg:.4,breadcrumbs:20,oil:12,paprikaPowder:1}),part('Kålsallad',{cabbage:90,carrot:30,lime:.25,coriander:4}),part('Limesås och bröd',{yogurt:40,mayo:10,lime:.25,tortillas:2,avocado:40})],
 ['Strimla kål och morot och massera med lite salt och limen under Kålsallad. Vänd ner hackad koriander.','Skär fisken i grova strimlor. Vänd i mjöl med paprika, sedan uppvispat ägg och sist ströbröd.','Stek i oljan på medelvärme cirka 3 minuter per sida tills gyllene och fisken är genomlagad och lätt delar sig.','Blanda yoghurt och majonnäs med limen under Limesås och bröd. Fyll varma tortillas med kål, fisk, avokado och sås.'],{lunchbox:false});

d('laxpasta','Krämig laxpasta med citron och ärtor','Italienskt','pasta',25,20,[
 part('Laxsås',{salmon:150,cream:60,lemon:.3,dill:5,peas:90,garlic:2,butter:5}),part('Pasta',{pasta:85})],
 ['Koka pastan enligt förpackningen och spara lite pastavatten. Kontrollera att laxen är benfri och skär i stora tärningar.','Fräs pressad vitlök försiktigt i smöret i 30 sekunder. Tillsätt grädde och 40 ml vatten per portion och låt koka upp.','Lägg i lax och ärtor och sjud varsamt cirka 5–7 minuter tills laxen är genomlagad. Rör försiktigt så att bitarna håller ihop.','Vänd ner pasta, dill och finrivet citronskal. Smaka av med citronsaft och späd med pastavatten till lagom krämig sås.'],{easy:true});

d('poke','Pokébowl med varmrökt lax och mango','Asiatiskt','bowl',35,25,[
 part('Ris',{sushiRice:75,ricevinegar:10,sugar:3}),part('Lax och grönsaker',{smokedSalmon:130,edamame:70,cucumber:80,mango:60,avocado:40}),part('Sesamdressing',{soy:10,lime:.3,sesameoil:4,sesame:3,ginger:3})],
 ['Skölj riset och koka enligt förpackningen. Rör ner risvinäger och socker och låt riset ånga av utan lock.','Tillaga edamame enligt förpackningen och tina mangon om den är fryst. Skär gurka och avokado och dela den varmrökta laxen i bitar.','Vispa ihop soja, limesaft, sesamolja och finriven ingefära till dressing.','Lägg ris och toppings i skålar, ringla över dressing och strö på sesam. Servera direkt; kyl eventuella rester av riset snabbt.'],{lunchbox:true,easy:true});

d('scampi','Linguine med räkor, vitlök och chili','Italienskt','pasta',25,20,[
 part('Vitlöksräkor',{shrimp:160,garlic:4,chili:.3,oil:12,lemon:.4,parsley:6,freshTomato:100}),part('Linguine',{pasta:90})],
 ['Tina räkorna i kyl om de är frysta och låt rinna av väl. Receptet använder skalade, redan kokta räkor. Koka linguine och spara lite pastavatten.','Fräs skivad vitlök och chili i oljan på låg till medelhög värme cirka 1 minut utan att vitlöken bränns.','Tillsätt tärnad tomat och sjud 3 minuter. Vänd ner pastan och lite pastavatten så att olja och vatten bildar en lätt sås.','Ta pannan från värmen och vänd ner räkor, persilja och citron. Värm räkorna varsamt i den heta pastan; lång kokning gör dem sega.'],{lunchbox:false,easy:true});

d('moules','Moules marinières med ugnspommes','Franskt','skaldjursrätt',50,30,[
 part('Musslor i vinsås',{freshMussels:500,onion:50,garlic:3,whitewine:80,cream:40,butter:8,parsley:6}),part('Ugnspommes',{potato:260,oil:10})],
 ['Sätt ugnen på 225 °C. Skär potatisen i stavar, torka, blanda med olja och rosta 30–35 minuter.','Skrubba färska levande musslor under kallt vatten och dra bort skägget. Kasta trasiga musslor och öppna musslor som inte stänger sig när du knackar på dem. Mängden inkluderar skal.','Fräs hackad lök och vitlök i smöret. Tillsätt matlagningsvin och grädde och koka upp ordentligt.','Lägg i musslorna, lägg på lock och koka kraftigt 4–6 minuter. Skaka grytan någon gång. Kasta musslor som inte har öppnat sig, strö på persilja och servera direkt med pommes.'],{lunchbox:false});

d('raksmorgas','Räksmörgås med ägg och dillmajonnäs','Nordiskt','smörgås',25,20,[
 part('Smörgås',{sourdough:100,butter:5,lettuce:25,egg:1,shrimp:140,cucumber:50,freshTomato:70}),part('Dillmajonnäs',{mayo:20,yogurt:25,dill:5,lemon:.3})],
 ['Koka ägget cirka 9 minuter och kyl i kallt vatten. Skala och skiva. Låt skalade kokta räkor rinna av noga.','Blanda majonnäs, yoghurt, dill och lite citronsaft. Smaka av med peppar och spara en citronklyfta till servering.','Bred smör på brödet och lägg på sallad, ägg, gurka och tomat.','Toppa generöst med räkor och klicka på dillmajonnäsen. Servera direkt eller förvara väl kyld fram till servering.'],{lunchbox:false,easy:true});

d('halloumitacos','Halloumitacos med mangosalsa','Mexikanskt','tacos',25,25,[
 part('Stekt halloumi',{halloumi:130,oil:5,paprikaPowder:1}),part('Mangosalsa',{mango:70,freshTomato:70,redonion:20,lime:.3,coriander:5}),part('Bröd och avokadokräm',{tortillas:2,avocado:50,yogurt:30,lettuce:30})],
 ['Tina mangon och tärna den med tomat och rödlök. Blanda med lime och hackad koriander.','Mosa avokadon med yoghurt och smaka av. Strimla salladen och värm tortillabröden.','Torka halloumin, skär i stavar och stek i oljan tills gyllene på båda sidor. Pudra över paprikapulver mot slutet.','Fyll bröden med sallad, halloumi, avokadokräm och salsa. Servera direkt medan osten är varm och mjuk.'],{lunchbox:false,easy:true});

d('baked-feta','Baked feta pasta med körsbärstomater','Medelhavet','pasta',40,10,[
 part('Ugnsbakad feta och tomat',{feta:90,freshTomato:250,garlic:3,oil:10,oregano:.5,basil:5}),part('Pasta',{pasta:85})],
 ['Sätt ugnen på 225 °C. Använd gärna hela körsbärstomater till mängden färsk tomat. Lägg i en liten form med olja, oregano och skalad vitlök.','Lägg fetaosten mitt i tomaterna och baka cirka 25–30 minuter tills tomaterna spruckit och osten mjuknat.','Koka pastan enligt förpackningen och spara lite pastavatten.','Mosa feta, tomater och vitlök direkt i formen. Vänd ner pasta och basilika och späd med lite pastavatten. Smaka före saltning eftersom fetaosten är salt.'],{easy:true});

d('vodkapasta','Krämig tomatpasta med parmesan, utan vodka','Italienskt','pasta',25,20,[
 part('Krämig tomatsås',{onion:40,garlic:3,tomatoPaste:35,cream:70,butter:10,chili:.2,parmesan:20}),part('Rigatoni och basilika',{pasta:90,basil:5})],
 ['Koka rigatoni enligt förpackningen och spara pastavatten. Finhacka lök och vitlök.','Fräs löken mjuk i smöret cirka 5 minuter. Lägg i vitlök, chili och tomatpuré och fräs ytterligare 2 minuter under omrörning.','Tillsätt grädde och 60 ml pastavatten per portion. Sjud 3–4 minuter tills såsen är blank och smaka av.','Vänd ner pasta och parmesan på låg värme och späd vid behov. Toppa med basilika. Såsen är inspirerad av vodka pasta men här används ingen alkohol.'],{easy:true});

d('mac-cheese','Mac and cheese med broccoli','Amerikanskt','gratäng',35,25,[
 part('Makaroner och broccoli',{pasta:85,broccoli:150}),part('Ostsås',{butter:10,flour:10,milk:150,cheese:60,mustard:5}),part('Krispigt täcke',{breadcrumbs:12,oil:4})],
 ['Sätt ugnen på 225 °C. Koka makaronerna 2 minuter kortare än förpackningens tid och lägg i små broccolibuketter sista 2 minuterna. Häll av.','Smält smöret i en kastrull och vispa ner mjölet. Späd med mjölken lite i taget och sjud 5 minuter under omrörning.','Ta från värmen, rör ner senap och riven ost och smaka av. Blanda med makaroner och broccoli i en ugnsform.','Blanda ströbröd med oljan, strö över och gratinera 10 minuter tills ytan är gyllene.']);

d('tortellini','Tortellinigratäng med spenat och tomat','Italienskt','gratäng',30,15,[
 part('Tortellini och tomatsås',{tortellini:180,tomatoes:180,garlic:3,spinach:70,oil:5,oregano:.5}),part('Osttäcke',{mozzarella:40,parmesan:10})],
 ['Sätt ugnen på 225 °C. Fräs hackad vitlök försiktigt i oljan, tillsätt tomater och oregano och sjud 8 minuter.','Tina och krama ur spenaten och rör ner i såsen. Koka färsk osttortellini 1 minut kortare än förpackningens tid och häll av.','Vänd tortellinin med såsen i en ugnsform. Fördela mozzarella och parmesan ovanpå.','Gratinera cirka 10 minuter tills osten fått färg och fyllningen är genomvarm. Låt vila ett par minuter före servering.'],{easy:true});

d('cannelloni','Cannelloni med ricotta och spenat','Italienskt','gratäng',55,30,[
 part('Ricottafyllning',{ricotta:100,spinach:130,parmesan:15,nutmeg:.1}),part('Pastarullar',{lasagna:70}),part('Tomatsås och täcke',{tomatoes:220,garlic:3,oil:8,oregano:.5,mozzarella:35})],
 ['Sätt ugnen på 200 °C. Sjud tomater med pressad vitlök, olja och oregano i 10 minuter. Tina spenaten och krama ur mycket noga.','Blanda spenat med ricotta, parmesan och muskot och smaka av. Förkoka torkade lasagneplattor några åt gången tills de går att rulla, cirka 4–5 minuter; färska plattor behöver inte förkokas.','Bred lite sås i formen. Fördela fyllning på plattorna och rulla ihop från kortsidan. Lägg med skarven nedåt, täck helt med återstående sås och strö över mozzarella.','Täck med folie och baka 20 minuter. Ta av folien och baka 10 minuter till, eller tills pastan är helt mjuk. Låt vila 5 minuter.']);

d('misoramen','Misoramen med svamp, tofu och ägg','Japanskt','nudelsoppa',30,25,[
 part('Misobuljong och svamp',{miso:18,stock:2,mushroom:120,ginger:5,garlic:3,soy:6,sesameoil:4}),part('Nudlar och topping',{noodles:75,tofu:100,egg:1,spinach:50,springonion:15,sesame:3})],
 ['Koka ägget 7–9 minuter beroende på önskad gula. Kyl och skala. Skiva svamp och tärna tofu.','Fräs svamp i sesamoljan. Tillsätt vitlök och ingefära och sedan buljongpulver, soja och 400 ml vatten per portion. Sjud 8 minuter.','Koka nudlarna separat enligt förpackningen. Lägg tofu och spenat i buljongen och värm igenom.','Ta kastrullen från värmen. Rör ut mison i lite varm buljong och blanda tillbaka. Fördela nudlar och buljong i skålar och toppa med delat ägg, salladslök och sesam.']);

d('summer-rolls','Färska vietnamesiska vårrullar med jordnötsdipp','Vietnamesiskt','vårrullar',40,35,[
 part('Rullar och fyllning',{ricePaper:45,riceNoodles:45,shrimp:100,carrot:60,cucumber:80,lettuce:30,coriander:6}),part('Jordnötsdipp',{peanutButter:25,soy:8,lime:.4,honey:5})],
 ['Tillaga risnudlarna enligt förpackningen, skölj kallt och låt rinna av. Använd skalade kokta räkor. Strimla morot, gurka och sallad tunt.','Vispa jordnötssmör med soja, lime, honung och varmt vatten lite i taget till en krämig dipp.','Doppa ett rispapper i taget i ljummet vatten några sekunder enligt förpackningen. Lägg på en fuktig skärbräda; det fortsätter mjukna där.','Lägg en liten rad nudlar, grönsaker, koriander och räkor på nedre delen. Vik in sidorna och rulla tätt. Upprepa och servera direkt med dippen.'],{lunchbox:false});

d('smashed-potato','Krispig smashed potato-sallad med kikärtor','Nordiskt','sallad',55,20,[
 part('Rostad potatis och kikärtor',{potato:250,beans:100,oil:10,paprikaPowder:1}),part('Yoghurtdressing och grönsaker',{yogurt:70,mayo:10,mustard:5,lemon:.25,cucumber:100,redonion:20,dill:6})],
 ['Sätt ugnen på 225 °C. Koka små potatisar med skal tills mjuka, cirka 15–20 minuter, och häll av.','Lägg potatis på bakplåtspapper, tryck platta med ett glas och pensla med oljan. Lägg väl avrunna kikärtor bredvid och krydda med paprika. Rosta 25 minuter tills kanterna är krispiga.','Blanda yoghurt, majonnäs, senap, citron och dill. Tärna gurka och finhacka rödlök.','Låt potatisen svalna några minuter och vänd försiktigt med dressing, kikärtor och grönsaker precis före servering.'],{lunchbox:false,easy:true});

d('crispy-rice','Crispy rice-sallad med edamame och avokado','Asiatiskt','sallad',60,25,[
 part('Krispigt ris',{rice:70,oil:8,paprikaPowder:1}),part('Sallad',{edamame:130,cucumber:100,carrot:50,avocado:60,springonion:15,coriander:5}),part('Limedressing',{soy:12,lime:.5,sesameoil:5,honey:6,sesame:4})],
 ['Koka riset enligt förpackningen och sprid direkt tunt på en ren plåt så att ångan går ur. Sätt ugnen på 220 °C.','Blanda riset med olja och paprika och bred ut glest på bakplåtspapper. Rosta cirka 25 minuter, vänd ett par gånger och låt få gyllene krispiga kanter.','Tillaga edamame enligt förpackningen och låt svalna. Skär grönsakerna och vispa ihop dressingens ingredienser.','Blanda grönsaker och edamame med dressingen. Vänd ner det krispiga riset precis före servering. För matlåda förvaras ris och sallad separat.']);

d('caprese','Caprese med rostat surdegsbröd','Italienskt','sallad',15,15,[
 part('Tomat och mozzarella',{freshTomato:250,mozzarella:100,basil:8,oil:10,vinegar:5}),part('Rostat bröd',{sourdough:100,garlic:2})],
 ['Skiva rumstempererade tomater och låt mozzarellan rinna av ordentligt innan den skivas eller rivs i bitar.','Varva tomat och mozzarella på en tallrik. Riv över basilikan och krydda försiktigt.','Rosta surdegsbrödet i brödrost eller torr panna. Gnid den varma ytan lätt med en delad vitlöksklyfta.','Ringla olja och lite vinäger över salladen och servera med det varma brödet.'],{lunchbox:false,easy:true});

d('chevre-chaud','Chèvre chaud med äpple och valnötter','Franskt','sallad',25,20,[
 part('Chèvretoast',{sourdough:90,goatCheese:80,honey:10}),part('Äppel- och valnötssallad',{lettuce:60,apple:100,walnuts:20,oil:8,vinegar:8,mustard:4})],
 ['Sätt ugnen på 225 °C med grilleffekt. Lägg surdegsbrödet på en plåt och fördela skivad chèvre ovanpå.','Rosta valnötterna kort i torr panna. Skär äpplet tunt och skölj och torka salladen.','Vispa ihop olja, vinäger och senap. Vänd med sallad och äpple och lägg upp på tallrik.','Gratinera toasten 5–8 minuter tills osten fått färg; håll uppsikt under grillen. Ringla över honung och servera på salladen med nötterna.'],{lunchbox:false});

d('vasterbottenpaj','Västerbottenspaj med grönsallad','Nordiskt','paj',75,25,[
 part('Pajskal',{flour:60,butter:25}),part('Ostfyllning',{cheese:60,egg:1,cream:70,milk:30}),part('Grönsallad',{lettuce:60,cucumber:80,freshTomato:80,oil:5,vinegar:5})],
 ['Sätt ugnen på 200 °C. Använd Västerbottensost till mängden lagrad ost. Nyp ihop mjöl och smör och tillsätt cirka 10 ml kallt vatten per portion till en deg.','Tryck ut degen tunt i pajform och kyl 15 minuter. Nagga och förgrädda 10 minuter.','Vispa ihop ägg, grädde och mjölk och blanda med riven ost och peppar. Häll i skalet och grädda 25–30 minuter tills fyllningen stannat.','Låt vila 10 minuter. Blanda skuren sallad, gurka och tomat med olja och vinäger och servera till pajen.']);

d('raraka','Rårakor med svamp, crème fraiche och rödlök','Nordiskt','potatisrätt',35,30,[
 part('Rårakor',{potato:300,oil:12,butter:8}),part('Svamptopping',{mushroom:180,butter:5,sourcream:50,redonion:25,dill:5,lemon:.25})],
 ['Skala och riv potatisen grovt. Krama ur vätskan i en ren kökshandduk och krydda potatisen precis före stekning.','Stek skivad svamp i torr panna tills vätskan kokat bort. Tillsätt smöret under Svamptopping och låt få färg.','Hetta upp olja och smör under Rårakor i en stor panna. Tryck ut potatisen i tunna kakor och stek 4–6 minuter per sida tills mjuka i mitten och krispiga på ytan.','Toppa rårakorna med svamp, crème fraiche, finhackad rödlök och dill. Servera med citron.'],{lunchbox:false});

d('zucchiniplattar','Zucchiniplättar med feta och yoghurtsås','Medelhavet','grönsaksbiffar',35,30,[
 part('Zucchiniplättar',{zucchini:220,feta:50,egg:1,flour:35,springonion:20,oil:12,dill:4}),part('Yoghurtsås och tomater',{yogurt:70,garlic:2,lemon:.25,freshTomato:150})],
 ['Riv zucchinin grovt, salta lätt och låt stå i durkslag 10 minuter. Krama sedan ur så mycket vätska som möjligt.','Blanda zucchini med smulad feta, ägg, mjöl, skivad salladslök och dill. Smeten ska vara tjock och skedbar.','Stek små plättar i oljan på medelvärme cirka 3–4 minuter per sida tills gyllene och ägget i mitten har stelnat.','Blanda yoghurt, pressad vitlök och citron. Servera plättarna med såsen och skivade tomater.']);

d('majsfritters','Majsfritters med avokadosalsa','Mexikanskt','grönsaksbiffar',30,25,[
 part('Majsfritters',{corn:150,egg:1,flour:40,milk:30,bakingpowder:2,springonion:20,cumin:.5,oil:10}),part('Avokadosalsa',{avocado:70,freshTomato:100,redonion:15,lime:.4,coriander:5})],
 ['Låt majsen rinna av noga. Vispa ihop ägg och mjölk och rör ner mjöl, bakpulver och spiskummin. Vänd ner majs och skivad salladslök.','Tärna avokado och tomat och blanda med finhackad rödlök, lime och koriander till salsa.','Hetta upp oljan i en panna. Klicka ut små fritters och platta till lite. Stek på medelvärme cirka 3 minuter per sida.','Kontrollera att smeten har stannat i mitten och servera direkt med avokadosalsan.'],{lunchbox:false});

d('sotpotatis','Bakad sötpotatis med kikärtor och jordnötssås','Asiatiskt','bakad potatis',65,20,[
 part('Bakad sötpotatis',{sweetpotato:300,oil:5}),part('Kikärtsfyllning',{beans:150,paprikaPowder:1,oil:5,spinach:40}),part('Jordnötssås',{peanutButter:20,lime:.4,soy:8,yogurt:40})],
 ['Sätt ugnen på 225 °C. Halvera sötpotatisen på längden, pensla med oljan under Bakad sötpotatis och lägg med snittytan nedåt på bakplåtspapper. Baka 40–50 minuter tills helt mjuk.','Låt kikärtorna rinna av och torka dem. Blanda med paprika och oljan under Kikärtsfyllning och rosta bredvid potatisen sista 20 minuterna.','Rör jordnötssmör med lime, soja och lite varmt vatten till sås. Rör ner yoghurt när såsen svalnat något.','Luckra upp sötpotatisens innanmäte med gaffel och fyll med spenat och varma kikärtor. Ringla över jordnötssåsen.'],{easy:true});

d('chili-sin-carne','Chili sin carne med ris och lime','Mexikanskt','gryta',40,20,[
 part('Bönchili',{kidneybeans:130,blackbeans:100,onion:60,pepper:100,garlic:3,tomatoes:200,tomatoPaste:15,cumin:1,smokedpaprika:1,chili:.2,oil:8}),part('Ris och tillbehör',{rice:60,lime:.3,coriander:5})],
 ['Koka riset. Hacka lök och paprika och fräs i oljan cirka 5 minuter.','Tillsätt pressad vitlök, tomatpuré, spiskummin, rökt paprika och chili och fräs ytterligare 1 minut.','Häll i tomater och 60 ml vatten per portion. Sjud 15 minuter. Skölj de redan kokta bönorna, låt rinna av och sjud med i 10 minuter.','Mosa några bönor mot grytans kant så att chilin blir fylligare. Smaka av med lime och servera med ris och koriander.'],{easy:true});

d('omelett','Fransk omelett med champinjoner och sallad','Franskt','äggrätt',20,20,[
 part('Omelett',{egg:3,butter:8,milk:15}),part('Svampfyllning',{mushroom:160,butter:5,parsley:5}),part('Sallad och bröd',{lettuce:40,freshTomato:100,sourdough:60})],
 ['Stek skivad svamp i torr panna tills vätskan kokat bort. Tillsätt smöret under Svampfyllning och persiljan och låt få färg.','Vispa ägg med mjölk och lite salt. Värm smöret under Omelett i en nonstickpanna på medellåg värme.','Häll i äggen och rör försiktigt med en värmetålig slickepott medan äggen börjar stelna. Sluta röra när ytan är krämig och botten håller ihop.','Lägg svampen på ena halvan och vik över den andra. Låt äggsmeten precis stanna utan att omeletten blir torr. Servera med sallad, tomat och bröd.'],{lunchbox:false,easy:true});

d('arancini','Arancini med mozzarella och tomatsås','Italienskt','risrätt',95,45,[
 part('Risotto och fyllning',{risottoRice:70,onion:30,stock:2,butter:8,parmesan:15,mozzarella:40}),part('Panering och ugnsbakning',{flour:10,egg:.5,breadcrumbs:25,oil:12}),part('Tomatsås och sallad',{tomatoes:180,garlic:3,basil:5,rocket:25})],
 ['Fräs hackad lök i smöret. Rör ner risottoris och tillsätt buljongen utrörd i cirka 250 ml hett vatten per portion, lite i taget. Rör och sjud cirka 20 minuter tills riset är mjukt och risotton fast. Rör ner parmesan.','Sprid ut risotton tunt i en ren form och kyl snabbt cirka 25 minuter tills den går att forma. Sätt ugnen på 225 °C och sjud tomater med vitlök i en separat kastrull.','Forma cirka 3 bollar per portion med fuktiga händer och göm en mozzarellabit i mitten av varje. Vänd i mjöl, ägg och ströbröd. Lägg på bakplåtspapper och pensla med oljan.','Baka 20–25 minuter, vänd försiktigt halvvägs, tills gyllene och genomheta med smält ost. Smaka av tomatsåsen och servera med basilika och rucola.']);

d('gnocchi-salvia','Gnocchi med brynt smör, salvia och ärtor','Italienskt','pasta',20,20,[
 part('Gnocchi och ärtor',{gnocchi:230,peas:100}),part('Brynt salviasmör',{butter:18,sage:3,lemon:.25,parmesan:20}),part('Grönsallad',{rocket:30,freshTomato:100})],
 ['Koka gnocchin enligt förpackningen och lägg i ärtorna sista minuten. Häll av och spara lite kokvatten.','Smält smöret i en ljus panna och värm vidare under omrörning tills det doftar nötigt och blir gyllenbrunt. Ta genast från värmen.','Lägg i salviabladen och vänd sedan ner gnocchi och ärtor. Tillsätt lite kokvatten så att smöret fördelas utan att bli fett i botten.','Smaka av med citron och toppa med parmesan. Servera med rucola och skivade tomater.'],{easy:true});

d('sausage-rolls','Smördegsrullar med fläskfärs och kålsallad','Brittiskt','smördegsrätt',50,25,[
 part('Färsfyllning och smördeg',{porkMince:140,puff:90,onion:30,mustard:6,thyme:.4,egg:.5,breadcrumbs:8}),part('Kålsallad',{cabbage:100,carrot:40,yogurt:45,vinegar:5})],
 ['Sätt ugnen på 200 °C. Blanda fläskfärsen med finriven lök, senap, timjan, ströbröd och hälften av ägget.','Lägg fyllningen som en smal längd på smördegen. Vik runt, nyp ihop skarven noga och lägg skarven nedåt på bakplåtspapper. Skär i portionsbitar.','Pensla med resten av ägget och skär ett litet snitt i varje rulle. Baka 25–30 minuter tills smördegen fått färg och färsen är minst 70 °C i mitten.','Strimla kål och morot och blanda med yoghurt och vinäger. Servera rullarna med kålsalladen.']);

d('steak-sandwich','Steak sandwich med karamelliserad lök','Amerikanskt','smörgås',35,30,[
 part('Biff och lök',{beefSteak:160,onion:100,butter:8,oil:4}),part('Senapskräm',{sourcream:40,mustard:8}),part('Bröd och grönsaker',{sourdough:110,rocket:30,freshTomato:80,pickles:20})],
 ['Skiva löken tunt och stek långsamt i smöret cirka 20 minuter tills mjuk och gyllene. Tillsätt en skvätt vatten om den börjar brännas.','Blanda crème fraiche och senap. Skiva tomaten, skölj rucolan och rosta brödet.','Torka biffskivorna och stek hastigt i oljan i het panna. Låt vila några minuter och skär i strimlor tvärs över fibrerna.','Bred krämen på brödet och fyll med rucola, tomat, biff, lök och gurka. Servera direkt.'],{lunchbox:false});

d('currywurst','Currywurst med ugnspommes och gurksallad','Tyskt','korvrätt',45,20,[
 part('Korv och currysås',{hotdog:160,ketchup:35,tomatoPaste:10,curryPowder:2,vinegar:5,oil:5}),part('Ugnspommes',{potato:280,oil:10}),part('Gurksallad',{cucumber:120,yogurt:40,dill:4})],
 ['Sätt ugnen på 225 °C. Skär potatisen i stavar, torka och blanda med oljan under Ugnspommes. Rosta 30–35 minuter och vänd en gång.','Sjud ketchup, tomatpuré, curry, vinäger och 30 ml vatten per portion i en liten kastrull i 5 minuter.','Stek grillkorven i oljan under Korv och currysås tills ordentligt genomvarm och brynt. Skiva och vänd med currysåsen.','Blanda tunt skivad gurka med yoghurt och dill. Servera till korv och pommes.']);

d('loaded-fries','Loaded fries med BBQ-kyckling och ost','Amerikanskt','potatisrätt',45,25,[
 part('Ugnspommes',{potato:280,oil:10,paprikaPowder:1}),part('BBQ-kyckling',{chicken:150,bbqSauce:25,oil:5}),part('Topping och yoghurtsås',{cheese:35,freshTomato:80,springonion:15,yogurt:50,lime:.25})],
 ['Sätt ugnen på 225 °C. Skär potatisen i smala stavar och blanda med olja och paprika under Ugnspommes. Rosta cirka 30 minuter och vänd halvvägs.','Skär kycklingen smått och stek i oljan under BBQ-kyckling tills helt genomstekt, minst 70 °C. Rör ner BBQ-såsen och 1 msk vatten per portion.','Fördela kyckling och riven ost över potatisen och baka ytterligare 5 minuter tills osten smält.','Blanda yoghurt med lime. Toppa plåten med tärnad tomat och salladslök och ringla över yoghurtsåsen strax före servering.'],{lunchbox:false});

d('pizza-bianco','Pizza bianco med potatis och rosmarin','Italienskt','pizza',110,30,[
 part('Pizzadeg',{flour:110,yeast:2,oil:5}),part('Potatis och osttopping',{potato:100,sourcream:45,mozzarella:50,rosemary:.5,garlic:2,oil:4}),part('Rucola',{rocket:25})],
 ['Blanda torrjäst med mjölet enligt förpackningen. Arbeta in 65 ml ljummet vatten per portion, oljan under Pizzadeg och lite salt. Knåda 8 minuter och låt jäsa övertäckt cirka 60 minuter.','Värm ugnen till 250 °C med en plåt i. Skiva potatisen mycket tunt, cirka 1 mm, och förkoka 2 minuter i vatten. Låt rinna av och torka.','Kavla degen tunt på bakplåtspapper. Bred på crème fraiche med pressad vitlök och fördela potatis, mozzarella och örtkrydda. Ringla över oljan under Potatis och osttopping.','Dra över till den heta plåten och baka cirka 10–12 minuter tills botten fått färg och potatisen är mjuk. Toppa med rucola.'],{lunchbox:false});

d('biff-lindstrom','Biff à la Lindström med potatis och stekt ägg','Nordiskt','husmanskost',45,35,[
 part('Rödbetsbiffar',{beef:150,cookedBeets:70,onion:30,capers:8,egg:.4,breadcrumbs:10,butter:8}),part('Potatis och ägg',{potato:250,egg:1,oil:8}),part('Gurksallad',{cucumber:80,vinegar:5,dill:4})],
 ['Skala och tärna potatisen smått och stek i oljan tills mjuk och gyllene, cirka 20–25 minuter. Vänd regelbundet.','Finhacka de kokta avsvalnade rödbetorna med lök och kapris och blanda med färs, ägget under Rödbetsbiffar och ströbröd. Låt svälla 5 minuter.','Forma biffar och stek i smöret cirka 4 minuter per sida tills genomstekta, minst 70 °C. Stek ägget under Potatis och ägg i en nonstickpanna tills vitan stelnat.','Blanda tunt skivad gurka med vinäger och dill. Servera till potatis, biff och ägg.']);

d('skinka-spenat','Bräckt skinka med spenatstuvning och ägg','Nordiskt','husmanskost',30,25,[
 part('Skinka och ägg',{ham:130,egg:1,butter:4}),part('Spenatstuvning',{spinach:160,butter:8,flour:8,milk:120,nutmeg:.1}),part('Potatis',{potato:220})],
 ['Koka potatisen mjuk. Tina spenaten och pressa bort överflödig vätska.','Smält smöret under Spenatstuvning och vispa ner mjölet. Späd med mjölken och sjud 5 minuter under omrörning. Vänd ner spenaten och smaka av med muskot.','Stek tjocka skivor kokt skinka kort på båda sidor i smöret under Skinka och ägg. Lägg åt sidan och stek ägget tills vitan stelnat.','Servera skinka och ägg med potatis och spenatstuvning. Salta försiktigt eftersom skinkan redan är salt.']);

d('svamptoast','Svamptoast med pocherat ägg och sallad','Nordiskt','smörgås',30,25,[
 part('Svampstuvning',{mushroom:200,onion:30,butter:10,flour:6,cream:45,milk:40,parsley:5}),part('Toast och ägg',{sourdough:100,egg:1,vinegar:5}),part('Grönsallad',{lettuce:50,freshTomato:80})],
 ['Stek skivad svamp i torr panna tills vätskan kokat bort. Tillsätt smör och hackad lök och stek tills löken är mjuk.','Pudra med mjöl, rör om och späd med grädde och mjölk. Sjud 5 minuter och smaka av med persilja, salt och peppar.','Koka upp en kastrull vatten med vinäger och sänk till svag sjudning. Knäck ägget i en kopp och låt försiktigt glida ner i vattnet. Pochera cirka 4 minuter tills vitan stelnat och lyft med hålslev.','Rosta brödet och toppa med svampstuvning och väl avrunnet ägg. Servera med sallad och tomat.'],{lunchbox:false});

export function buildFavoritesRecipes(products){return rows.map(r=>({...r,family:r.id,origin:'Matplaneraren',tested:false,nutritionEstimated:true,imagePending:true,kcal:Math.round(Object.entries(r.ingredients).reduce((sum,[id,q])=>sum+q*products[id].kcalPerUnit,0)/5)*5}));}
