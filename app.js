"use strict";
{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const T={
needWp:["Always free. Cafés pay you directly.","હંમેશા ફ્રી. કાફે તમને સીધા પૈસા આપશે.","हमेशा मुफ़्त। कैफ़े आपको सीधे पैसे देंगे।"],
name:["Your name","તમારું નામ","आपका नाम"],
phone:["Mobile number","મોબાઇલ નંબર","मोबाइल नंबर"],
ok:["I am 18 or older. A café sees my name and number only after I say yes to its request.","મારી ઉંમર 18 કે વધુ છે. હું હા કહું પછી જ કાફેને મારું નામ અને નંબર દેખાશે.","मेरी उम्र 18 या ज़्यादा है। मेरे हाँ कहने के बाद ही कैफ़े को मेरा नाम और नंबर दिखेगा।"],
save:["Save","સેવ કરો","सेव करें"],
cafe:["Café or restaurant name","કાફે કે રેસ્ટોરન્ટનું નામ","कैफ़े या रेस्टोरेंट का नाम"],
eName:["Write the name.","નામ લખો.","नाम लिखिए।"],
ePhone:["Enter a 10-digit mobile number.","10 આંકડાનો મોબાઇલ નંબર લખો.","10 अंकों का मोबाइल नंबर लिखिए।"],
eOk:["Tick the box to continue.","આગળ વધવા ટિક કરો.","आगे बढ़ने के लिए टिक कीजिए।"],
hi:["Hello","નમસ્તે","नमस्ते"],
isOn:["Cafés can send you requests today.","આજે કાફે તમને કામ મોકલી શકે છે.","आज कैफ़े आपको काम भेज सकते हैं।"],
tapOn:["Tap when you are free for work today","આજે કામ માટે ફ્રી હો તો અહીં દબાવો","आज काम के लिए खाली हैं तो यहाँ दबाइए"],
on:["Free today!","આજે ફ્રી!","आज खाली!"],
off:["Free?","ફ્રી છો?","खाली हैं?"],
reset:["This turns off by itself every night.","આ દરરોજ રાત્રે આપોઆપ બંધ થઈ જાય છે.","यह हर रात अपने आप बंद हो जाता है।"],
edit:["Edit my details","મારી વિગતો બદલો","मेरी जानकारी बदलें"],
del:["Delete my profile","મારી પ્રોફાઇલ કાઢી નાખો","मेरी प्रोफ़ाइल हटाएँ"],
free:["Free today","આજે ફ્રી","आज खाली"],
day:["a day","એક દિવસના","एक दिन के"],
newW:["New, no ratings yet","નવા, હજી રેટિંગ નથી","नए, अभी रेटिंग नहीं"],
member:["new workers left today","નવા કામદાર આજે બાકી","नए कामगार आज बाकी"],
mineNone:["People you ask are kept here, with their answer.","તમે જેને પૂછો તે અને તેમનો જવાબ અહીં દેખાશે.","जिनसे आप पूछेंगे, वे और उनका जवाब यहाँ दिखेगा।"],
did:["Did they come?","તેઓ આવ્યા?","क्या वे आए?"],
yes:["Yes, came","હા, આવ્યા","हाँ, आए"],
no:["Didn’t come","ન આવ્યા","नहीं आए"],
rate:["How was the work?","કામ કેવું હતું?","काम कैसा था?"],
memH:["New workers, every day","રોજ નવા કામદાર","रोज़ नए कामगार"],
memP:["You have used your two free requests.","તમારી બે ફ્રી રિક્વેસ્ટ વપરાઈ ગઈ.","आपकी दो मुफ़्त रिक्वेस्ट हो गईं।"],
mo:["a month. Stop any time.","મહિને. ગમે ત્યારે બંધ કરો.","महीना। कभी भी बंद करें।"],
start:["Start membership","સભ્યપદ શરૂ કરો","सदस्यता शुरू करें"],
act:["You are a member until","તમે સભ્ય છો, તારીખ સુધી","आप सदस्य हैं, तारीख तक"],
stop:["Stop membership","સભ્યપદ બંધ કરો","सदस्यता बंद करें"],
owner:["Owner page","માલિકનું પેજ","मालिक का पेज"],
hidden:["Your profile is paused after two missed shifts.","બે વાર ન આવવાથી તમારી પ્રોફાઇલ બંધ છે.","दो बार न आने से आपकी प्रोफ़ाइल बंद है।"],
busy:["Not free today. You can call back when they are free.","આજે ફ્રી નથી. ફ્રી હોય ત્યારે ફરી બોલાવી શકશો.","आज खाली नहीं हैं। खाली होने पर फिर बुला सकेंगे।"],
lim:["You have asked 5 new workers today. More tomorrow.","આજે 5 નવા કામદારને પૂછ્યું. વધુ કાલે.","आज 5 नए कामगारों से पूछ लिया। और कल।"],
more:["Show 3 others","બીજા 3 બતાવો","दूसरे 3 दिखाएँ"],
h1:["Staff missing today?","આજે સ્ટાફ ઓછો છે?","आज स्टाफ़ कम है?"],
sub:["Ask someone free near you, in a minute.","નજીકમાં ફ્રી હોય તેને એક મિનિટમાં પૂછો.","पास में जो खाली है, उससे एक मिनट में पूछिए।"],
needS:["I need staff","મારે સ્ટાફ જોઈએ છે","मुझे स्टाफ़ चाहिए"],
needW:["I want work, free","મારે કામ જોઈએ છે, ફ્રી","मुझे काम चाहिए, मुफ़्त"],
o1:["Tap the job you need","જે કામ માટે જોઈએ તે દબાવો","जिस काम के लिए चाहिए वह दबाइए"],
o2:["See three people free today","આજે ફ્રી હોય એવા ત્રણ લોકો જુઓ","आज खाली तीन लोग देखिए"],
o3:["Send a request. When they say yes, call them","રિક્વેસ્ટ મોકલો. હા કહે એટલે ફોન કરો","रिक्वेस्ट भेजिए। हाँ कहें तो फ़ोन कीजिए"],
who:["Who do you need?","કોની જરૂર છે?","किसकी ज़रूरत है?"],
where:["Where is your café?","તમારું કાફે ક્યાં છે?","आपका कैफ़े कहाँ है?"],
free3:["Free today","આજે ફ્રી","आज खाली"],
change:["Change job or area","કામ કે વિસ્તાર બદલો","काम या इलाका बदलें"],
call:["Call","ફોન કરો","फ़ोन करें"],
left:["free requests left","ફ્રી રિક્વેસ્ટ બાકી","मुफ़्त रिक्वेस्ट बाकी"],
nobody:["Nobody else is free for this job right now.","આ કામ માટે અત્યારે બીજું કોઈ ફ્રી નથી.","इस काम के लिए अभी और कोई खाली नहीं है।"],
other:["Choose another job","બીજું કામ પસંદ કરો","दूसरा काम चुनिए"],
joinH:["Which café is this for?","કયા કાફે માટે?","किस कैफ़े के लिए?"],
joinP:["Just once. Your first two workers are free.","માત્ર એક વાર. પહેલા બે કામદાર ફ્રી.","सिर्फ़ एक बार। पहले दो कामगार मुफ़्त।"],
done:["Done","થઈ ગયું","हो गया"],
w1:["What work do you do?","તમે કયું કામ કરો છો?","आप कौन सा काम करते हैं?"],
w1p:["Choose one or more.","એક કે વધુ પસંદ કરો.","एक या ज़्यादा चुनिए।"],
w2:["How long have you done it?","કેટલા સમયનો અનુભવ છે?","कितने समय का अनुभव है?"],
w3:["Where do you want work?","તમારે ક્યાં કામ જોઈએ?","आपको काम कहाँ चाहिए?"],
w4:["Last step","છેલ્લું પગલું","आखिरी कदम"],
pay:["Pay for one day","એક દિવસના પૈસા","एक दिन के पैसे"],
next:["Next","આગળ","आगे"],
joinW:["Join free","ફ્રી જોડાઓ","मुफ़्त जुड़ें"],
delQ:["Delete your account?","એકાઉન્ટ કાઢી નાખવું છે?","अकाउंट हटाना है?"],
delP:["Your name, number and history are removed for good. Any membership stops too.","તમારું નામ, નંબર અને રેકોર્ડ કાયમ માટે નીકળી જશે. સભ્યપદ પણ બંધ થશે.","आपका नाम, नंबर और रिकॉर्ड हमेशा के लिए हट जाएगा। सदस्यता भी बंद होगी।"],
no2:["Keep it","રહેવા દો","रहने दें"],
t1:["Find","શોધો","ढूँढें"],
t2:["My team","મારી ટીમ","मेरी टीम"],
t3:["Plan","પ્લાન","प्लान"],
b1:["Five new workers every day","રોજ પાંચ નવા કામદાર","रोज़ पाँच नए कामगार"],
b2:["Call back people you liked","ગમેલા કામદારને ફરી બોલાવો","पसंद के कामगार को फिर बुलाइए"],
b3:["Real ratings from other cafés","બીજા કાફેના સાચા રેટિંગ","दूसरे कैफ़े की सच्ची रेटिंग"],
ask:["Send request","રિક્વેસ્ટ મોકલો","रिक्वेस्ट भेजें"],
askA:["Ask again","ફરી પૂછો","फिर पूछें"],
startQ:["What time should they start?","કેટલા વાગ્યે આવવાનું?","कितने बजे आना है?"],
wait:["Waiting for their answer","જવાબની રાહ","जवाब का इंतज़ार"],
waitP:["They have one hour. We will show it here.","તેમની પાસે એક કલાક છે. જવાબ અહીં દેખાશે.","उनके पास एक घंटा है। जवाब यहाँ दिखेगा।"],
cancel:["Cancel request","રિક્વેસ્ટ રદ કરો","रिक्वेस्ट रद्द करें"],
yesIs:["Said yes. Call to agree the details.","હા કહ્યું. ફોન કરીને વિગત નક્કી કરો.","हाँ कहा। फ़ोन करके बात तय कीजिए।"],
sDeclined:["Can’t come today","આજે નહીં આવી શકે","आज नहीं आ सकते"],
sLapsed:["No answer","જવાબ ન મળ્યો","जवाब नहीं मिला"],
sWithdrawn:["Can no longer come. Your request was given back.","હવે નહીં આવી શકે. તમારી રિક્વેસ્ટ પાછી મળી.","अब नहीं आ सकते। आपकी रिक्वेस्ट वापस मिली।"],
came:["Came","આવ્યા","आए"],
starts:["Start","શરૂ","शुरू"],
jobN:["needs you today","ને આજે તમારી જરૂર છે","को आज आपकी ज़रूरत है"],
jobY:["Yes, I will come","હા, હું આવીશ","हाँ, मैं आऊँगा"],
jobX:["No","ના","नहीं"],
going:["You are going to","તમે જઈ રહ્યા છો","आप जा रहे हैं"],
cant:["I can’t come","હું નહીં આવી શકું","मैं नहीं आ सकता"],
cantQ:["Tell the café you can’t come?","કાફેને કહેવું છે કે તમે નહીં આવો?","कैफ़े को बताएँ कि आप नहीं आएँगे?"],
cantP:["They will look for someone else.","તેઓ બીજા કોઈને શોધશે.","वे किसी और को ढूँढेंगे।"],
noJob:["Requests from cafés appear here.","કાફેની રિક્વેસ્ટ અહીં દેખાશે.","कैफ़े की रिक्वेस्ट यहाँ दिखेंगी।"],
alertOn:["Turn on alerts","સૂચના ચાલુ કરો","सूचना चालू करें"],
alertP:["So you know at once when there is news.","જેથી સમાચાર તરત મળે.","ताकि खबर तुरंत मिले।"],
alertNo:["Alerts are off on this phone. Open Badli now and then to check.","આ ફોનમાં સૂચના બંધ છે. વચ્ચે વચ્ચે Badli ખોલીને જુઓ.","इस फ़ोन में सूचना बंद है। बीच-बीच में Badli खोलकर देखिए।"],
logH:["Log in with your email","ઇમેઇલથી લોગિન કરો","ईमेल से लॉगिन करें"],
email:["Email","ઇમેઇલ","ईमेल"],
spam:["Look in spam too.","સ્પામમાં પણ જુઓ.","स्पैम में भी देखें।"],
eMail:["Enter your email address.","તમારું ઇમેઇલ લખો.","अपना ईमेल लिखिए।"],
eNum:["Another account uses this mobile number. Check it, or write to us from Help.","આ મોબાઇલ નંબર બીજા એકાઉન્ટમાં છે. નંબર તપાસો, કે મદદમાંથી અમને લખો.","यह मोबाइल नंबर दूसरे अकाउंट में है। नंबर जाँचें, या मदद से हमें लिखें।"],
sendC:["Send me a code","કોડ મોકલો","कोड भेजें"],
codeH:["Enter the 6-digit code","6 આંકડાનો કોડ લખો","6 अंकों का कोड लिखिए"],
codeP:["We sent it to","અહીં મોકલ્યો છે:","यहाँ भेजा है:"],
check:["Continue","આગળ વધો","आगे बढ़ें"],
again:["Send a new code","નવો કોડ મોકલો","नया कोड भेजें"],
agree:["By continuing you accept the","આગળ વધવાથી તમે સ્વીકારો છો","आगे बढ़ने पर आप मानते हैं"],
terms:["Terms","શરતો","शर्तें"],
priv:["Privacy","ગોપનીયતા","गोपनीयता"],
help:["Help","મદદ","मदद"],
login:["Log in","લોગિન","लॉगिन"],
acc:["My account","મારું એકાઉન્ટ","मेरा अकाउंट"],
logP:["Cafés and workers both log in here.","કાફે અને કામદાર બંને અહીં લોગિન કરે.","कैफ़े और कामगार दोनों यहाँ लॉगिन करें।"],
paidOk:["Payment received. You are a member.","પેમેન્ટ મળ્યું. તમે સભ્ય છો.","पेमेंट मिला। आप सदस्य हैं।"],
have:["Already joined? Log in","પહેલેથી જોડાયા છો? લોગિન","पहले से जुड़े हैं? लॉगिन"],
out:["Log out","લોગ આઉટ","लॉग आउट"],
delAc:["Delete my account","મારું એકાઉન્ટ કાઢી નાખો","मेरा अकाउंट हटाएँ"],
rep:["Report a problem","ફરિયાદ કરો","शिकायत करें"],
repH:["What happened?","શું થયું?","क्या हुआ?"],
repP:["We will look at it. You two will not see each other again on Badli.","અમે તપાસીશું. તમે બંને Badli પર ફરી એકબીજાને દેખાશો નહીં.","हम देखेंगे। आप दोनों Badli पर फिर एक-दूसरे को नहीं दिखेंगे।"],
repB:["Send report","ફરિયાદ મોકલો","शिकायत भेजें"],
renew:["Renews by itself. Stop any time.","આપોઆપ ચાલુ રહેશે. ગમે ત્યારે બંધ કરો.","अपने आप चालू रहेगी। कभी भी बंद करें।"],
ends:["Will not renew.","આગળ ચાલુ નહીં રહે.","आगे चालू नहीं रहेगी।"],
paying:["Payment by UPI or card on Razorpay’s page.","Razorpay ના પેજ પર UPI કે કાર્ડથી પેમેન્ટ.","Razorpay के पेज पर UPI या कार्ड से पेमेंट।"],
soon:["Membership opens soon.","સભ્યપદ જલ્દી શરૂ થશે.","सदस्यता जल्द शुरू होगी।"],
freeP:["Your first two workers are free.","પહેલા બે કામદાર ફ્રી.","पहले दो कामगार मुफ़्त।"],
notM:["No active membership","સભ્યપદ ચાલુ નથી","सदस्यता चालू नहीं है"],
eNet:["No connection. Try again.","કનેક્શન નથી. ફરી પ્રયત્ન કરો.","कनेक्शन नहीं है। फिर कोशिश कीजिए।"],
eSms:["We could not send the email. Check the address or try later.","ઇમેઇલ મોકલી શકાયો નહીં. સરનામું તપાસો કે પછી પ્રયત્ન કરો.","ईमेल नहीं भेजा जा सका। पता जाँचें या बाद में कोशिश करें।"],
eCode:["That code is wrong or old.","કોડ ખોટો કે જૂનો છે.","कोड गलत या पुराना है।"],
eWait:["Too many tries. Wait a minute.","ઘણી વાર પ્રયત્ન થયો. એક મિનિટ રાહ જુઓ.","बहुत बार कोशिश हुई। एक मिनट रुकिए।"],
eBusy:["They are no longer free. Choose someone else.","તે હવે ફ્રી નથી. બીજા કોઈને પસંદ કરો.","वे अब खाली नहीं हैं। किसी और को चुनिए।"],
eGone:["This request has ended.","આ રિક્વેસ્ટ પૂરી થઈ ગઈ.","यह रिक्वेस्ट खत्म हो गई।"],
eTaken:["You already have work today.","આજે તમારી પાસે કામ છે.","आज आपके पास काम है।"],
eEarly:["Wait until the start time.","શરૂ થવાના સમય સુધી રાહ જુઓ.","शुरू होने के समय तक रुकिए।"],
load:["One moment…","એક ક્ષણ…","एक पल…"]};
const ROLES=[['Helper','હેલ્પર','हेल्पर'],['Dishwasher','વાસણ ધોનાર','बर्तन धोने वाला'],['Waiter','વેઇટર','वेटर'],['Cleaner','સફાઈ','सफ़ाई'],['Cook','રસોઇયો','रसोइया'],['Tea and coffee','ચા અને કોફી','चाय और कॉफ़ी']];
const IC=['<path d="M8 3v5a4 4 0 0 0 8 0V3M8 8c-3 1-4 3-4 6v7h16v-7c0-3-1-5-4-6M9 15h6v3H9z"/>','<circle cx="12" cy="13" r="8"/><circle cx="12" cy="13" r="4"/><path d="M5 3v2M9 2v1M19 3v2"/>','<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7M10.500 7h3M7 20h10"/>','<path d="M15 3l-4 9M7 12h9l2 9H4zM8 17v4M12 17v4"/>','<path d="M7 14v6h10v-6M7 14a4 4 0 0 1-1-7.800A5 5 0 0 1 12 4a5 5 0 0 1 6 2.200A4 4 0 0 1 17 14M7 17h10"/>','<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3"/>'];
const ic=p=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,PH=ic('<path d="M6 3h3l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>');
const AREAS=[['Navrangpura','નવરંગપુરા','नवरंगपुरा'],['CG Road','સીજી રોડ','सीजी रोड'],['Vastrapur','વસ્ત્રાપુર','वस्त्रापुर'],['Satellite','સેટેલાઇટ','सैटेलाइट'],['Prahlad Nagar','પ્રહલાદ નગર','प्रह्लाद नगर'],['SG Highway','એસજી હાઇવે','एसजी हाईवे'],['Bopal','બોપલ','बोपल'],['Gota','ગોતા','गोता'],['Chandkheda','ચાંદખેડા','चांदखेड़ा'],['Maninagar','મણિનગર','मणिनगर']];
const EXP=[['I am new','હું નવો છું','मैं नया हूँ'],['1 to 2 years','1 થી 2 વર્ષ','1 से 2 साल'],['3 to 5 years','3 થી 5 વર્ષ','3 से 5 साल'],['Over 5 years','5 વર્ષથી વધુ','5 साल से ज़्यादा']];
const art=`<svg viewBox="0 0 400 330" role="img" aria-label="A waiter in a waistcoat and bow tie holding a silver serving dish"><circle cx="206" cy="196" r="168" fill="#125a5e"/><path d="M96 330c0-104 10-176 74-196l36-10 36 10c64 20 74 92 74 196Z" fill="#fff"/><path d="M244 134c62 20 72 92 72 196h-44c0-90-4-150-34-190Z" fill="#d7e4e4"/><path d="M168 138c-26 40-32 102-32 192h70V214Z" fill="#0b2224"/><path d="M244 138c26 40 32 102 32 192h-70V214Z" fill="#06181a"/><path d="M168 138l38 76 38-76-38-18Z" fill="#fff"/><path d="M206 214l38-76-38-18Z" fill="#e9f0f0"/><path d="M186 84h40v44l-20 16-20-16Z" fill="#b57653"/><path d="M172 56c0-22 14-36 34-36s34 14 34 36c0 26-14 46-34 46s-34-20-34-46Z" fill="#c98a68"/><path d="M206 20c20 0 34 14 34 36 0 26-14 46-34 46Z" fill="#b57653" opacity=".55"/><path d="M168 58c-4-34 16-50 40-50 26 0 40 18 36 50-4-14-10-20-18-24-16 6-34 6-46 0-6 6-10 12-12 24Z" fill="#06181a"/><path d="M192 72c4-6 10-6 14-2 4-4 10-4 14 2-6 5-10 4-14 1-4 3-8 4-14-1Z" fill="#06181a"/><path d="M198 82c5 4 11 4 16 0" fill="none" stroke="#7a3a26" stroke-width="3" stroke-linecap="round"/><path d="M184 54c3-3 8-3 11 0M217 54c3-3 8-3 11 0" fill="none" stroke="#06181a" stroke-width="3.500" stroke-linecap="round"/><path d="M178 122l28 20-14 16Z M234 122l-28 20 14 16Z" fill="#fff"/><path d="M206 148l-30-15v30ZM206 148l30-15v30Z" fill="#d7ae74"/><circle cx="206" cy="148" r="7" fill="#b98a4e"/><g fill="#d7ae74"><circle cx="206" cy="236" r="4.500"/><circle cx="206" cy="264" r="4.500"/><circle cx="206" cy="292" r="4.500"/></g><path d="M150 214h30v6h-30z" fill="#d7ae74"/><path d="M284 172c8 40 20 64 34 60s18-34 18-66" fill="none" stroke="#fff" stroke-width="34" stroke-linejoin="round"/><path d="M318 160l30 5 5-20-30-8Z" fill="#c98a68"/><ellipse cx="330" cy="132" rx="66" ry="9" fill="#8d8a94"/><ellipse cx="330" cy="127" rx="66" ry="8" fill="#f2f1f5"/><path d="M278 124c0-72 104-72 104 0Z" fill="#d5d3dc"/><path d="M330 70c52 0 52 54 52 54h-34c0-26-6-44-18-54Z" fill="#a9a6b3"/><path d="M292 112c4-18 12-27 24-30" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="330" cy="65" r="7" fill="#f2f1f5"/></svg>`;
const C=window.BADLI||{},IOS=!!window.Capacitor?.isNativePlatform?.(),db=C.url&&window.supabase?supabase.createClient(C.url,C.key):null;
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});
const blank=()=>({v:3,l:0,view:'home',tab:0,q:0,rl:-1,ar:-1,st:0,dw:{n:'',ph:'',em:'',a:-1,r:[],e:-1,p:600,ok:false},dc:{n:'',ph:'',em:''}});
let S=blank(),M=null,F=null,O=null,err='',sheet=null,busy=false,pg=0,seen={},toastT;
try{const x=JSON.parse(localStorage.getItem('badli'));if(x?.v===3)S={...S,...x}}catch{}
const save=()=>{try{localStorage.setItem('badli',JSON.stringify(S))}catch{}};
const t=k=>T[k][S.l],P=a=>a[S.l]||a[0],stars=w=>w.cnt?`★ ${(w.sum/w.cnt).toFixed(1)}`:t('newW'),first=n=>esc(String(n).split(' ')[0]);
const tel=p=>{let d=String(p).replace(/\D/g,'');if(d.length===12&&d.startsWith('91'))d=d.slice(2);if(d.length===11&&d[0]==='0')d=d.slice(1);return/^[6-9]\d{9}$/.test(d)?d:''};
const mail=e=>{e=String(e||'').trim().toLowerCase();return/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e)?e:''};
const clock=h=>new Date('2000-01-01T'+h).toLocaleTimeString(['en-IN','gu-IN','hi-IN'][S.l],{hour:'numeric',minute:'2-digit'});

/* talking to the server */
const EM={busy:'eBusy',asked:'eBusy',gone:'eGone',taken:'eTaken',early:'eEarly',limit:'lim',number:'eNum',phone:'ePhone'};
async function rpc(n,a){const{data,error}=await db.rpc(n,a);if(error)throw Error(error.message||'net');return data}
const why=e=>{const m=String(e?.message||e);return EM[m]?t(EM[m]):t('eNet')};
async function run(f){if(busy)return;busy=true;err='';document.body.classList.add('busy');try{await f()}catch(e){if(e.message==='quota'){sheet=null;await sync();S.view='cafe';S.tab=2}else{err=why(e);if(!sheet&&!['worker','edit','login'].includes(S.view))toast(err)}}busy=false;document.body.classList.remove('busy');draw()}
async function sync(){if(!db)return;const{data:{session}}=await db.auth.getSession();if(!session){M=null;return}
 let m;try{m=await rpc('me')}catch(e){if(e.message==='login')M=null;return}
 for(const x of [...m.team,...m.jobs]){const old=seen[x.id];if(old&&old!==x.st&&m.team.includes(x)&&x.st==='accepted')toast(esc(x.n)+': '+t('yesIs'));seen[x.id]=x.st}m.email=session.user?.email||'';M=m}
const look=async()=>{F=null;draw();try{F=await rpc('find_workers',{p_role:S.rl,p_area:S.ar,p_page:pg})}catch(e){F={list:[],pages:0};toast(why(e))}draw()};
const tell=id=>db.functions.invoke('notify',{body:{id}}).catch(()=>{});
function toast(m){const x=$('toast');x.textContent=m;x.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>x.hidden=true,5000)}

/* membership: Razorpay's own window, then we ask Razorpay what was really paid */
const pay=d=>new Promise((ok,no)=>{const open=()=>{const x=new Razorpay({key:d.key,subscription_id:d.sub,name:'Badli',description:t('memH'),image:'icon-192.png',theme:{color:'#07393c'},prefill:{contact:'+91'+M.phone,email:M.email},handler:ok,modal:{ondismiss:ok}});x.open()};if(window.Razorpay)return open();const s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=open;s.onerror=()=>no(Error('net'));document.head.append(s)});
async function paid(){for(let i=0;i<4;i++){await db.functions.invoke('membership',{body:{do:'check'}});await sync();if(M?.cafe?.member)return toast(t('paidOk'));await new Promise(r=>setTimeout(r,1500))}}
async function late(){if(!M?.cafe||M.cafe.member||!await rpc('my_sub').catch(()=>0))return;await db.functions.invoke('membership',{body:{do:'check'}}).catch(()=>{});await sync();draw()}

/* alerts */
const canWeb='serviceWorker'in navigator&&'PushManager'in window&&!!C.vapid,NP=()=>window.Capacitor?.Plugins?.PushNotifications;
let alerts=IOS?'ask':canWeb?({granted:'on',denied:'no'}[Notification.permission]||'ask'):'no';
const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function push(ask){try{
 if(IOS){const p=NP();if(!p){alerts='no';return}let s=(await p.checkPermissions()).receive;if(s!=='granted'&&ask)s=(await p.requestPermissions()).receive;alerts=s==='granted'?'on':s==='denied'?'no':'ask';if(alerts==='on'){if(!push.up){push.up=1;await p.addListener('registration',x=>rpc('save_push',{p_kind:'ios',p_token:push.tok=x.value}).catch(()=>{}));await p.addListener('pushNotificationReceived',()=>refresh());await p.addListener('pushNotificationActionPerformed',()=>refresh())}await p.register()}return}
 if(!canWeb)return;if(ask&&Notification.permission==='default')await Notification.requestPermission();alerts={granted:'on',denied:'no'}[Notification.permission]||'ask';if(alerts!=='on')return;
 const r=await navigator.serviceWorker.register('sw.js'),s=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(C.vapid)});push.tok=JSON.stringify(s);await rpc('save_push',{p_kind:'web',p_token:push.tok})}catch(e){console.warn('alerts',e.message);if(ask)alerts='no'}}
const bell=()=>alerts==='on'?'':alerts==='ask'?`<div class="w"><p>${t('alertP')}</p><button class="alt" data-a="alerts">${t('alertOn')}</button></div>`:`<p class="sm mut">${t('alertNo')}</p>`;

/* screens */
const links=()=>`<p class="sm mut lk"><a href="terms.html">${t('terms')}</a><a href="privacy.html">${t('priv')}</a><a href="support.html">${t('help')}</a></p>`;
const acct=()=>`<div class="acct"><button class="txt" data-a="logout">${t('out')}</button><button class="txt" data-a="askDel">${t('delAc')}</button></div>${links()}`;
const E_=()=>err?`<p class="err" role="alert">${err}</p>`:'';
const PERSON=ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>');
const home=()=>`<section class="hero"><div class="hin">${art}<div class="htx"><h1>${t('h1')}</h1><p>${t('sub')}</p><button class="go" data-a="cafe">${t('needS')}</button><button class="alt" data-a="worker">${t('needW')}</button></div></div></section><div class="pad"><ul class="how">${[[IC[2],'o1'],['<circle cx="8" cy="9" r="3"/><circle cx="17" cy="9" r="3"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15 14c4 0 7 2 7 6"/>','o2'],['','o3']].map(([p,k])=>`<li><span class="av">${p?ic(p):PH}</span><h3>${t(k)}</h3></li>`).join('')}</ul>${M?acct():`<button class="alt" data-a="login">${PERSON}${t('login')}</button>${links()}`}${M?.owner?'<button class="alt" data-a="owner">Owner page</button>':''}</div>`;
const prog=(n,of)=>`<div class="prog" role="img" aria-label="${n} / ${of}"><i style="width:${n/of*100}%"></i></div>`;
const roleT=(k,on)=>`<div class="tiles">${ROLES.map((r,i)=>`<button data-${k}="${i}" ${on?`aria-pressed="${on(i)}"`:''}>${ic(IC[i])}${P(r)}</button>`).join('')}</div>`,low=(k,a,on)=>`<div class="tiles low">${a.map((r,i)=>`<button data-${k}="${i}" ${on===i?'aria-pressed="true"':''}>${P(r)}</button>`).join('')}</div>`;
const fName=(d,n)=>`<label for="${n}n">${t(n==='w'?'name':'cafe')}<input id="${n}n" data-d="d${n}.n" maxlength="50" autocomplete="${n==='w'?'name':'organization'}" value="${esc(d.n)}"></label>`,fTel=(d,n)=>`<label for="${n}p">${t('phone')}<input id="${n}p" data-d="d${n}.ph" type="tel" inputmode="numeric" maxlength="16" autocomplete="tel-national" value="${esc(d.ph||M?.phone||'')}"></label>`,fMail=(d,n)=>M?'':`<label for="${n}e">${t('email')}<input id="${n}e" data-d="d${n}.em" type="email" inputmode="email" autocapitalize="off" spellcheck="false" maxlength="100" autocomplete="email" value="${esc(d.em)}"></label>`;
const agree=()=>M?'':`<p class="sm mut">${t('agree')} <a href="terms.html">${t('terms')}</a>, <a href="privacy.html">${t('priv')}</a></p>`;
function wiz(){const d=S.dw,s=S.st;return`<div class="pad">${prog(s+1,4)}${[()=>`<h1>${t('w1')}</h1><p class="mut">${t('w1p')}</p>${roleT('r',i=>d.r.includes(i))}<button class="go" data-a="next" ${d.r.length?'':'disabled'}>${t('next')}</button>${M?'':`<button class="txt" data-a="login">${t('have')}</button>`}`,()=>`<h1>${t('w2')}</h1>${low('e',EXP,d.e)}`,()=>`<h1>${t('w3')}</h1>${low('g',AREAS,d.a)}`,()=>`<h1>${t('w4')}</h1><p class="mut">${t('needWp')}</p>${fName(d,'w')}${fTel(d,'w')}${fMail(d,'w')}<div style="display:grid;gap:6px"><b style="font-weight:600">${t('pay')}</b><div class="step"><button data-p="-50" aria-label="− 50">−</button><b aria-live="polite">₹${d.p}</b><button data-p="50" aria-label="+ 50">+</button></div></div><label class="ck"><input id="wk" type="checkbox" data-d="dw.ok" ${d.ok?'checked':''}><span>${t('ok')}</span></label>${sheet?'':E_()}<button class="go" data-a="saveW">${M?.worker?t('save'):t('joinW')}</button>${agree()}`][s]()}</div>`}
const job=j=>`<article class="w job"><h2>${j.st==='accepted'?`${t('going')}<br>${esc(j.cafe)}`:`${esc(j.cafe)} ${t('jobN')}`}</h2><p>${P(ROLES[j.role])}, ${P(AREAS[j.a])}<br>${t('starts')}: <b>${clock(j.start)}</b>, <b>₹${j.p}</b></p>${j.st==='accepted'?`<a class="btn go" href="tel:+91${j.ph}">${PH}${t('call')}</a><div class="two"><button class="alt" data-cant="${j.id}">${t('cant')}</button><button class="alt" data-rep="${j.id}">${t('rep')}</button></div>`:`<button class="go" data-yes="${j.id}">${t('jobY')}</button><div class="two"><button class="alt" data-no="${j.id}">${t('jobX')}</button><button class="alt" data-rep="${j.id}">${t('rep')}</button></div>`}</article>`;
function wHome(w){const on=w.free,J=M.jobs,going=J.some(j=>j.st==='accepted');return`<div class="pad"><h2 style="text-align:center">${t('hi')}, ${first(w.n)}</h2>${J.map(job).join('')}${w.paused?`<p class="err">${t('hidden')} <a href="support.html">${t('help')}</a></p>`:going?'':`<button id="sw" data-a="free" aria-pressed="${on}"><span class="big">${on?t('on'):t('off')}</span>${on?t('isOn'):t('tapOn')}</button><p class="sm mut" style="text-align:center">${t('reset')}${J.length?'':'<br>'+t('noJob')}</p>`}${bell()}<div class="w"><div class="r"><span class="av">${ic(IC[w.r[0]])}</span><div><h3>${w.r.map(i=>P(ROLES[i])).join(', ')}</h3><p class="mut sm">${P(AREAS[w.a])}, ${stars(w)}</p></div><div class="pay"><b>₹${w.p}</b><span class="sm mut">${t('day')}</span></div></div></div><button class="alt" data-a="editW">${t('edit')}</button>${acct()}</div>`}
const card=(w,ti,x)=>`<article class="w"><div class="r"><span class="av">${ic(IC[w.role??(w.r.includes(S.rl)?S.rl:w.r[0])])}</span><div><h3>${ti}</h3><p class="mut sm">${P(AREAS[w.a])}<br>${w.e?P(EXP[w.e])+', ':''}${stars(w)}</p></div><div class="pay"><b>₹${w.p}</b><span class="sm mut">${t('day')}</span></div></div>${x}</article>`;
function find(){if(S.q===0)return`<div class="pad"><h1>${t('who')}</h1>${roleT('k')}</div>`;if(S.q===1)return`<div class="pad"><h1>${t('where')}</h1>${low('h',AREAS,S.ar)}</div>`;const c=M?.cafe;
 return`<div class="pad"><div><h1>${P(ROLES[S.rl])}</h1><p class="mut"><span class="dot">${t('free3')}</span>. ${c?c.left:2} ${c?.member?t('member'):t('left')}</p></div>${!F?`<p class="mut">${t('load')}</p>`:F.list.map(w=>card(w,P(ROLES[S.rl]),`<button class="go" data-c="${w.w}">${t('ask')}</button>`)).join('')||`<p>${t('nobody')}</p><button class="go" data-a="again">${t('other')}</button>`}${F?.pages>1?`<button class="alt" data-a="more">${t('more')}</button>`:''}${F?.list.length?`<button class="txt" data-a="again">${t('change')}</button>`:''}</div>`}
function team(){const L=M?.team||[],rank=x=>x.today&&x.st==='accepted'?0:x.st==='sent'?1:x.st==='accepted'?2:3;
 return`<div class="pad"><h1>${t('t2')}</h1>${L.length?bell():''}${[...L].sort((a,b)=>rank(a)-rank(b)).map(w=>card(w,w.n?esc(w.n):P(ROLES[w.role]),
  w.st==='sent'?`<p><b>${t('wait')}</b><br><span class="sm mut">${t('waitP')} ${t('starts')}: ${clock(w.start)}</span></p><button class="alt" data-x="${w.id}">${t('cancel')}</button>`
  :w.st!=='accepted'?`<p class="mut">${t({declined:'sDeclined',lapsed:'sLapsed',withdrawn:'sWithdrawn'}[w.st])}</p>`
  :`${w.today&&!w.out?`<p>${t('yesIs')} ${t('starts')}: <b>${clock(w.start)}</b></p><a class="btn go" href="tel:+91${w.ph}">${PH}${t('call')}</a>`:''}${!w.out&&w.started?`<div style="display:grid;gap:8px"><b>${t('did')}</b><div class="two"><button class="alt" data-y="${w.id}">${t('yes')}</button><button class="alt" data-n="${w.id}">${t('no')}</button></div></div>`:w.out==='came'&&!w.stars?`<div><b>${t('rate')}</b><div class="star">${[1,2,3,4,5].map(n=>`<button data-s="${w.id}|${n}" aria-label="${n} / 5">★</button>`).join('')}</div></div>`:w.out?`<p class="mut">${w.out==='came'?t('came')+', '+'★'.repeat(w.stars):t('no')}</p>`:''}${!w.today&&w.free?`<button class="go" data-c="${w.w}" data-role="${w.role}">${t('askA')}</button>`:!w.today?`<p class="sm mut">${t('busy')}</p>`:''}<button class="txt" data-rep="${w.id}">${t('rep')}</button>`)).join('')||`<p class="mut">${t('mineNone')}</p><button class="go" data-t="0">${t('needS')}</button>`}</div>`}
const tick=ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>');
/* On iPhone the plan page only shows the state: no price, no purchase and no pointer to one. */
function plan(){const c=M?.cafe,m=c?.member,d=m&&new Date(c.until).toLocaleDateString(['en-IN','gu-IN','hi-IN'][S.l],{day:'numeric',month:'long'});
 return`<div class="pad"><h1>${m?t('act')+' '+d:IOS?t('notM'):t('memH')}</h1>${m?`<p class="mut">${c.renews?t('renew'):t('ends')}</p>`:c&&!c.left?`<p>${t('memP')}</p>`:`<p class="mut">${t('freeP')}</p>`}${IOS?'':`<div class="plan"><div><span class="big" style="display:block">₹499</span>${t('mo')}</div><ul>${['b1','b2','b3'].map(k=>`<li>${tick}${t(k)}</li>`).join('')}</ul>${m?`<button class="go" data-t="0">${t('needS')}</button>`:`<button class="go" data-a="start">${t('start')}</button>`}</div>${m?'':`<p class="sm mut" style="text-align:center">${t('paying')}</p>`}`}${IOS?`<button class="go" data-t="0">${t('needS')}</button>`:''}${m&&c.renews?`<button class="txt" data-a="stop">${t('stop')}</button>`:''}${M?acct():links()}</div>`}
function owner(){if(!O)return`<div class="pad"><p>One moment…</p></div>`;const n=x=>Number(x).toLocaleString('en-IN');return`<div class="pad"><h1>Owner page</h1><div class="stats"><div><b>${n(O.workers)}</b>workers</div><div><b>${n(O.free)}</b>free today</div><div><b>${n(O.cafes)}</b>cafés</div><div><b>${n(O.members)}</b>paying members</div><div><b>${n(O.accepted)} of ${n(O.today)}</b>requests accepted today</div><div><b>₹${n(O.month)}</b>received this month</div></div><h2>Reports</h2>${O.reports.map(r=>`<div class="w"><h3>${esc(r.n)}</h3><p>${esc(r.reason)}</p>${r.ph?`<a class="btn alt" href="tel:+91${r.ph}">${PH}${r.ph}</a>`:''}<div class="two">${r.worker?`<button class="alt" data-o="pause|${r.about}">Pause worker</button>`:''}<button class="alt" data-o="close|${r.id}">Close</button></div></div>`).join('')||'<p class="mut">None open.</p>'}<h2>Paused workers</h2>${O.paused.map(w=>`<div class="w"><h3>${esc(w.n)}</h3><p class="mut">Missed two shifts or paused by you. Cafés cannot see them.</p><button class="alt" data-o="restore|${w.id}">Bring back</button></div>`).join('')||'<p class="mut">None.</p>'}</div>`}
function dlg(){const D=$('dg'),k=sheet?.k;if(!k){if(D.open)D.close();return}const d=sheet;
 const body={
 join:()=>`<h2 id="dh">${t('joinH')}</h2><p class="mut">${t('joinP')}</p>${fName(S.dc,'c')}${fTel(S.dc,'c')}${fMail(S.dc,'c')}${E_()}<button class="go" data-a="saveC">${t('next')}</button>${agree()}`,
 login:()=>`<h2 id="dh">${t('logH')}</h2><p class="mut">${t('logP')}</p>${fMail(S.dc,'c')}${E_()}<button class="go" data-a="logGo">${t('sendC')}</button>${agree()}`,
 code:()=>`<h2 id="dh">${t('codeH')}</h2><p class="mut">${t('codeP')} <b style="overflow-wrap:anywhere">${esc(d.em)}</b>. ${t('spam')}</p><input id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-labelledby="dh" style="text-align:center;font-size:30px;letter-spacing:.3em">${E_()}<button class="go" data-a="verify">${t('check')}</button><button class="txt" data-a="resend">${t('again')}</button>`,
 ask:()=>`<h2 id="dh">${t('startQ')}</h2><input id="start" type="time" value="${d.start}" aria-labelledby="dh">${E_()}<button class="go" data-a="sendR">${t('ask')}</button>`,
 msg:()=>`<h2 id="dh">${d.m}</h2><button class="go" data-a="shut">${t('done')}</button>`,
 cant:()=>`<h2 id="dh">${t('cantQ')}</h2><p class="mut">${t('cantP')}</p>${E_()}<button class="go" data-a="cantY">${t('cant')}</button><button class="alt" data-a="shut">${t('no2')}</button>`,
 rep:()=>`<h2 id="dh">${t('repH')}</h2><input id="why" maxlength="300" aria-labelledby="dh"><p class="sm mut">${t('repP')}</p>${E_()}<button class="go" data-a="repY">${t('repB')}</button><button class="alt" data-a="shut">${t('no2')}</button>`,
 del:()=>`<h2 id="dh">${t('delQ')}</h2><p class="mut">${t('delP')}</p>${E_()}<button class="go" data-a="delY">${t('delAc')}</button><button class="alt" data-a="shut">${t('no2')}</button>`}[k]();
 const old=$('otp')?.value||'',oldS=$('start')?.value,oldW=$('why')?.value;D.innerHTML='<div>'+body+'</div>';if($('otp')&&old)$('otp').value=old;if($('start')&&oldS)$('start').value=oldS;if($('why')&&oldW)$('why').value=oldW;if(!D.open)D.showModal();if(k==='code')$('otp').focus()}
function draw(top){save();document.documentElement.lang=['en','gu','hi'][S.l];document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l===S.l));const w=M?.worker,c=S.view==='cafe',n=(M?.team||[]).filter(x=>x.today&&x.st==='accepted'&&!x.out).length;
 $('back').hidden=S.view==='home';$('me').setAttribute('aria-label',M?t('acc'):t('login'));$('me').classList.toggle('in',!!M);$('nav').hidden=!c;if(c)$('nav').innerHTML=[['t1','<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>'],['t2','<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>'],['t3','<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/>']].map(([k,p],i)=>`<button data-t="${i}" ${S.tab===i?'aria-current="page"':''}>${ic(p)}${t(k)}${i===1&&n?` (${n})`:''}</button>`).join('');
 $('v').innerHTML=(db?'':'<p class="err" style="padding:16px 20px">Badli is not connected to its server yet.</p>')+(S.view==='worker'&&w?wHome(w):S.view==='worker'||S.view==='edit'?wiz():c?[find,team,plan][S.tab]():S.view==='owner'?owner():home());dlg();if(top)scrollTo(0,0)}
const go=(v,k)=>{S.view=v;if(k!=null)S.tab=k;err='';sheet=null;draw(true);if(v==='cafe'&&S.tab===0&&S.q===2)look();if(M)refresh()};
async function refresh(){if(busy||!M||document.hidden)return;const b=JSON.stringify(M);await sync();if(JSON.stringify(M)!==b&&!busy&&!/INPUT/.test(document.activeElement?.tagName))draw()}
setInterval(refresh,10000);document.addEventListener('visibilitychange',refresh);

/* login: ask for a code, check it, then carry on with what the person was doing */
async function code(em,then){if(!db)throw Error('net');const{error}=await db.auth.signInWithOtp({email:em,options:{shouldCreateUser:true}});if(error){err=error.status===429?t('eWait'):error.status?t('eSms'):t('eNet');return}sheet={k:'code',em,then}}
const saveWorker=async()=>{const d=S.dw;await rpc('save_worker',{p_name:d.n,p_phone:tel(d.ph||M.phone),p_area:d.a,p_roles:d.r,p_exp:d.e,p_pay:d.p,p_adult:d.ok});await sync();sheet=null;S.view='worker'};
const saveCafe=async w=>{if(!M.cafe)await rpc('save_cafe',{p_name:S.dc.n.trim(),p_phone:tel(S.dc.ph||M.phone),p_area:S.ar<0?0:S.ar});await sync();w?openAsk(w):sheet=null};
const openAsk=w=>{const d=new Date(Date.now()+30*6e4);d.setMinutes(d.getMinutes()<30?30:60);const late=d.toLocaleDateString('en-CA')!==new Date().toLocaleDateString('en-CA');sheet={k:'ask',w:w.w,role:w.role,start:late?'23:30':d.toTimeString().slice(0,5)}};
const THEN={worker:saveWorker,cafe:x=>saveCafe(x.w),login:async()=>{sheet=null;S.view=M.worker&&!M.cafe?'worker':M.cafe?'cafe':S.view;if(S.view==='cafe')S.tab=1}};
const A={home:()=>go('home'),cafe:()=>go('cafe',0),worker(){if(!M?.worker)S.st=0;go('worker')},shut(){sheet=null;err='';draw()},
async owner(){go('owner');O=null;try{O=await rpc('owner_page')}catch(e){toast(why(e))}draw()},
back(){if(S.view==='cafe'&&S.tab===0&&S.q){S.q--;return draw(true)}if(S.view==='cafe'&&S.tab)return go('cafe',0);if((S.view==='worker'&&!M?.worker||S.view==='edit')&&S.st){S.st--;err='';return draw(true)}go(S.view==='edit'?'worker':'home')},
next(){S.st++;draw(true)},again(){S.q=0;draw(true)},more(){pg=(pg+1)%F.pages;look();scrollTo(0,0)},alerts:()=>push(true).then(()=>draw()),
login(){if(M)return go(M.worker&&!M.cafe?'worker':M.cafe?'cafe':'home',M.cafe?2:null);sheet={k:'login'};err='';draw()},logGo(){const em=mail(S.dc.em);if(!em){err=t('eMail');return draw()}run(()=>code(em,{k:'login'}))},
saveW(){const d=S.dw,em=mail(d.em);err=!d.n.trim()?t('eName'):!tel(d.ph||M?.phone)?t('ePhone'):!M&&!em?t('eMail'):!d.ok?t('eOk'):'';if(err)return draw();run(()=>M?saveWorker():code(em,{k:'worker'}))},
saveC(){const d=S.dc,em=mail(d.em);err=!d.n.trim()?t('eName'):!tel(d.ph||M?.phone)?t('ePhone'):!M&&!em?t('eMail'):'';if(err)return draw();const w=sheet.w;run(()=>M?saveCafe(w):code(em,{k:'cafe',w}))},
verify(){const v=$('otp').value.replace(/\D/g,''),{em,then}=sheet;if(v.length!==6){err=t('eCode');return draw()}run(async()=>{const{error}=await db.auth.verifyOtp({email:em,token:v,type:'email'});if(error){err=error.status===429?t('eWait'):error.status?t('eCode'):t('eNet');return}await sync();if(!M)throw Error('net');sheet=null;try{await THEN[then.k](then)}catch(e){if(then.k==='cafe')sheet={k:'join',w:then.w};throw e}push(false)})},
resend(){const{em,then}=sheet;run(()=>code(em,then))},
free(){const on=!M.worker.free;run(async()=>{await rpc('set_free',{p_on:on});M.worker.free=on;try{navigator.vibrate?.(30)}catch{}});if(on&&alerts==='ask')push(true).then(()=>draw())},
editW(){const w=M.worker;S.dw={n:w.n,ph:M.phone,em:'',a:w.a,r:[...w.r],e:w.e,p:w.p,ok:true};S.st=0;go('edit')},
sendR(){const s=$('start').value,{w,role}=sheet;if(!/^\d\d:\d\d/.test(s))return;run(async()=>{const id=await rpc('send_request',{p_worker:w,p_role:role,p_start:s});tell(id);await sync();sheet=null;S.view='cafe';S.tab=1;if(alerts==='ask')push(true).then(()=>draw());scrollTo(0,0)})},
cantY(){const id=sheet.id;run(async()=>{await rpc('withdraw',{p_id:id});tell(id);await sync();sheet=null})},
repY(){const id=sheet.id,m=$('why').value;run(async()=>{await rpc('report',{p_id:id,p_reason:m});await sync();sheet=null;toast(t('done'))})},
logout(){run(async()=>{if(push.tok)await rpc('drop_push',{p_kind:IOS?'ios':'web',p_token:push.tok}).catch(()=>{});await db.auth.signOut({scope:'local'});M=null;F=null;const l=S.l;S=blank();S.l=l})},
askDel(){sheet={k:'del'};err='';draw()},delY(){run(async()=>{if(M.cafe?.renews){const{error}=await db.functions.invoke('membership',{body:{do:'stop'}});if(error)throw error}await rpc('delete_me');await db.auth.signOut({scope:'local'}).catch(()=>{});M=null;F=null;const l=S.l;S=blank();S.l=l;sheet=null})},
start(){if(!M?.cafe){sheet={k:'join'};err='';return draw()}run(async()=>{const{data,error}=await db.functions.invoke('membership',{body:{do:'start'}});if(error){toast(error.context?.status===503?t('soon'):t('eNet'));return}await pay(data);await paid()})},
stop(){run(async()=>{const{error}=await db.functions.invoke('membership',{body:{do:'stop'}});if(error)throw error;await sync()})}};
const act=(n,id,a={},say)=>run(async()=>{await rpc(n,{p_id:id,...a});if(say)tell(id);await sync()});
document.addEventListener('click',e=>{if(e.target===$('dg'))return A.shut();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){S.l=+d.l;err='';draw()}else if(d.a)A[d.a]();else if(d.t)go('cafe',+d.t);
 else if(d.c){const w={w:d.c,role:d.role!=null?+d.role:S.rl};err='';if(M?.cafe)openAsk(w);else sheet={k:'join',w};draw()}
 else if(d.r){const r=S.dw.r,i=+d.r;S.dw.r=r.includes(i)?r.filter(x=>x!==i):[...r,i];draw()}
 else if(d.e){S.dw.e=+d.e;A.next()}else if(d.g){S.dw.a=+d.g;A.next()}else if(d.p){S.dw.p=Math.min(5000,Math.max(200,(+S.dw.p||600)+ +d.p));draw()}
 else if(d.k){S.rl=+d.k;S.q=1;draw(true)}else if(d.h){S.ar=+d.h;pg=0;S.q=2;scrollTo(0,0);look()}
 else if(d.yes)act('answer',d.yes,{p_yes:true},1);else if(d.no)act('answer',d.no,{p_yes:false},1);else if(d.x)act('cancel_request',d.x,{},1);
 else if(d.cant){sheet={k:'cant',id:d.cant};err='';draw()}else if(d.rep){sheet={k:'rep',id:d.rep};err='';draw()}
 else if(d.y)act('outcome',d.y,{p_came:true});else if(d.n)act('outcome',d.n,{p_came:false});else if(d.s){const[i,n]=d.s.split('|');act('outcome',i,{p_came:true,p_stars:+n})}
 else if(d.o){const[w,i]=d.o.split('|');run(async()=>{await rpc('owner_do',{p_what:w,p_id:i});O=await rpc('owner_page')})}});
$('dg').addEventListener('cancel',()=>{sheet=null;err=''});
document.addEventListener('input',e=>{const x=e.target,d=x.dataset;if(d.d){const[a,b]=d.d.split('.');S[a][b]=x.type==='checkbox'?x.checked:x.value;save()}else if(x.id==='otp'&&x.value.replace(/\D/g,'').length===6)A.verify()});
if(['owner','edit'].includes(S.view))S.view='home';draw();
sync().then(()=>{draw();if(S.view==='cafe'&&S.tab===0&&S.q===2)look();if(M){push(false).then(()=>draw());late()}});
}
