/* SPDX-FileCopyrightText: 2025 DocExplain
 * SPDX-License-Identifier: LicenseRef-SA-NC-1.0
 * DocuMate · Demonstration reader
 */
(() => {
  const labels={
    ar:["جرّب نموذجًا","اختر مستندًا افتراضيًا مع شرح معدّ مسبقًا. استخدم التطبيق للمستندات الشخصية.","مخالفة وقوف","رفض تأشيرة","عرض الشرح","نموذج المستند","استبدال النص الحالي بالنموذج؟","مثال افتراضي","العودة إلى المستند"],
    bn:["নমুনা দেখুন","কাল্পনিক নথি ও তার ব্যাখ্যা দেখুন। ব্যক্তিগত নথির জন্য অ্যাপটি ব্যবহার করুন।","পার্কিং জরিমানা","ভিসা প্রত্যাখ্যান","ব্যাখ্যা দেখুন","নমুনা নথি","বর্তমান লেখার বদলে নমুনাটি বসাবেন?","কাল্পনিক উদাহরণ","নথিতে ফিরুন"],
    hi:["उदाहरण देखें","पहले से तैयार व्याख्या वाला एक काल्पनिक दस्तावेज़ चुनें। निजी दस्तावेज़ों के लिए ऐप का उपयोग करें।","पार्किंग चालान","वीज़ा अस्वीकृति","व्याख्या देखें","नमूना दस्तावेज़","मौजूदा पाठ को उदाहरण से बदलें?","काल्पनिक उदाहरण","दस्तावेज़ पर लौटें"],
    pt:["Experimentar um exemplo","Escolha um documento fictício com uma explicação já preparada. Para documentos pessoais, utilize a aplicação.","Multa de estacionamento","Recusa de visto","Ver explicação","Documento de exemplo","Substituir o texto atual por este exemplo?","Exemplo fictício","Voltar ao documento"],
    ru:["Посмотреть пример","Выберите вымышленный документ с готовым объяснением. Для личных документов используйте приложение.","Штраф за парковку","Отказ в визе","Показать объяснение","Образец документа","Заменить текущий текст примером?","Вымышленный пример","Вернуться к документу"],
    zh:["查看示例","请选择一份附有预先编写的说明的虚构文件。处理个人文件请使用应用程序。","停车罚单","签证拒签信","查看说明","示例文件","要用此示例替换当前文本吗？","虚构示例","返回文件"],
    en:['Try a sample','Choose a fictional document. The explanation is prewritten. Personal documents require the app.','Parking ticket','Visa letter','Show the explanation','Sample document','Replace the current text with this sample?','Fictional example','Go back to the document'],
    fr:['Essayer avec un exemple','Choisissez un document fictif. Son explication est déjà rédigée. Pour un document personnel, utilisez l’application.','Avis de stationnement','Lettre de refus de visa','Voir l’explication','Document d’exemple','Remplacer le texte actuel par cet exemple ?','Exemple fictif','Revenir au document'],
    de:['Beispiel ausprobieren','Wählen Sie ein fiktives Dokument mit vorbereiteter Erklärung. Für eigene Dokumente benötigen Sie die App.','Parkbusse','Visumablehnung','Erklärung anzeigen','Beispieldokument','Aktuellen Text durch das Beispiel ersetzen?','Fiktives Beispiel','Zurück zum Dokument'],
    it:['Prova un esempio','Scegli un documento fittizio con spiegazione già pronta. Per i tuoi documenti usa l’app.','Multa per divieto di sosta','Rifiuto del visto','Mostra la spiegazione','Documento di esempio','Sostituire il testo con questo esempio?','Esempio fittizio','Torna al documento'],
    es:['Probar un ejemplo','Elige un documento ficticio con una explicación ya redactada. Para tus documentos utiliza la aplicación.','Multa de aparcamiento','Denegación de visado','Ver la explicación','Documento de ejemplo','¿Reemplazar el texto por este ejemplo?','Ejemplo ficticio','Volver al documento']
  };
  const examples={
  "fr": {
    "parking": {
      "text": "Avis de stationnement P-041\n\nLe 12 avril, le ticket était valable jusqu’à 14 h. Contrôle à 14 h 25. Montant indiqué sur l’avis, 40 €.",
      "result": "Le contrôle a eu lieu **25 minutes** après la fin du stationnement payé. L’avis réclame **40 €**. Il ne précise pas le délai de paiement."
    },
    "visa": {
      "text": "Demande de visa V-028\n\nNous ne pouvons pas accepter votre demande. L’attestation d’hébergement fournie ne couvre que les trois premières nuits du séjour de cinq nuits.",
      "result": "La demande est **refusée**. Le justificatif couvre trois nuits sur cinq. Il manque donc un justificatif pour **deux nuits**. La lettre ne précise pas la suite de la procédure."
    }
  },
  "en": {
    "parking": {
      "text": "Parking notice P-041\n\nOn 12 April the ticket expired at 2 pm. Inspection at 2.25 pm. The notice lists a charge of €40.",
      "result": "The inspection happened **25 minutes** after paid parking ended. The notice requests **€40**. It does not specify a payment deadline."
    },
    "visa": {
      "text": "Visa application V-028\n\nWe cannot approve your application. Your proof of accommodation covers only the first three nights of your five-night stay.",
      "result": "The application was **refused**. The document accounts for three of the five nights. Proof is missing for **two nights**. The letter does not specify the next steps."
    }
  },
  "de": {
    "parking": {
      "text": "Parkbusse P-041\n\nAm 12. April war der Parkschein bis 14 Uhr gültig. Kontrolle um 14.25 Uhr. Der Bescheid nennt einen Betrag von 40 €.",
      "result": "Die Kontrolle fand **25 Minuten** nach Ende der bezahlten Parkzeit statt. Der Bescheid verlangt **40 €**. Eine Zahlungsfrist steht nicht darin."
    },
    "visa": {
      "text": "Visumantrag V-028\n\nWir können Ihren Antrag nicht bewilligen. Der Unterkunftsnachweis gilt nur für die ersten drei der insgesamt fünf Übernachtungen.",
      "result": "Der Antrag wurde **abgelehnt**. Der Nachweis deckt drei von fünf Nächten ab. Für **zwei Nächte** fehlt er. Das Schreiben enthält keine Angaben zum weiteren Vorgehen."
    }
  },
  "es": {
    "parking": {
      "text": "Aviso de estacionamiento P-041\n\nEl 12 de abril el tique era válido hasta las 14.00. La inspección tuvo lugar a las 14.25. El aviso indica un importe de 40 €.",
      "result": "La inspección se hizo **25 minutos** después de que venciera el tique. Se reclaman **40 €**. El aviso no indica el plazo de pago."
    },
    "visa": {
      "text": "Solicitud de visado V-028\n\nNo podemos aprobar su solicitud. El justificante de alojamiento solo cubre las tres primeras noches de una estancia de cinco noches.",
      "result": "La solicitud ha sido **denegada**. El justificante cubre tres de las cinco noches. Faltan **dos noches** por justificar. La carta no indica los pasos siguientes."
    }
  },
  "it": {
    "parking": {
      "text": "Avviso di sosta P-041\n\nIl 12 aprile il biglietto era valido fino alle 14.00. Controllo alle 14.25. L’avviso indica un importo di 40 €.",
      "result": "Il controllo è avvenuto **25 minuti** dopo la scadenza della sosta pagata. L’avviso richiede **40 €** e non specifica il termine di pagamento."
    },
    "visa": {
      "text": "Domanda di visto V-028\n\nNon possiamo accogliere la domanda. Il documento che attesta la sistemazione copre solo le prime tre notti di un soggiorno di cinque notti.",
      "result": "La domanda è stata **respinta**. Il documento copre tre notti su cinque. Manca la conferma per **due notti**. La lettera non indica come procedere."
    }
  },
  "pt": {
    "parking": {
      "text": "Aviso de estacionamento P-041\n\nNo dia 12 de abril, o bilhete era válido até às 14h00. A fiscalização ocorreu às 14h25. O aviso indica um valor de 40 €.",
      "result": "A fiscalização ocorreu **25 minutos** após o fim do período pago. O aviso pede **40 €** e não indica o prazo de pagamento."
    },
    "visa": {
      "text": "Pedido de visto V-028\n\nNão podemos aprovar o seu pedido. O comprovativo de alojamento cobre apenas as três primeiras noites de uma estadia de cinco noites.",
      "result": "O pedido foi **recusado**. O documento cobre três das cinco noites. Falta comprovar o alojamento de **duas noites**. A carta não indica os próximos passos."
    }
  },
  "ru": {
    "parking": {
      "text": "Уведомление о парковке P-041\n\n12 апреля парковка была оплачена до 14.00. Проверка прошла в 14.25. В уведомлении указана сумма 40 €.",
      "result": "Проверка прошла через **25 минут** после окончания оплаченного времени. В уведомлении просят оплатить **40 €**, но не указан срок оплаты."
    },
    "visa": {
      "text": "Заявление на визу V-028\n\nМы не можем одобрить ваше заявление. Документ о проживании охватывает только первые три ночи из пяти.",
      "result": "В визе **отказано**. Проживание подтверждено на три ночи из пяти. Не хватает подтверждения ещё на **две ночи**. Дальнейшие действия в письме не указаны."
    }
  },
  "ar": {
    "parking": {
      "text": "إشعار وقوف P-041\n\nفي 12 أبريل كان الإيصال صالحًا حتى الساعة الثانية ظهرًا. جرى التفتيش في الثانية وخمس وعشرين دقيقة. المبلغ الوارد في الإشعار 40 يورو.",
      "result": "جرى التفتيش بعد **25 دقيقة** من انتهاء مدة الوقوف المدفوعة. يطلب الإشعار دفع **40 يورو** ولا يحدد مهلة للدفع."
    },
    "visa": {
      "text": "طلب تأشيرة V-028\n\nلم نتمكن من الموافقة على طلبكم. يغطي إثبات السكن الليالي الثلاث الأولى فقط من أصل خمس ليالٍ.",
      "result": "تم **رفض الطلب**. يغطي المستند ثلاث ليالٍ من أصل خمس. ينقص إثبات السكن لمدة **ليلتين**. لا تحدد الرسالة الخطوات التالية."
    }
  },
  "hi": {
    "parking": {
      "text": "पार्किंग सूचना P-041\n\n12 अप्रैल को टिकट दोपहर 2 बजे तक मान्य था। जाँच 2 बजकर 25 मिनट पर हुई। सूचना में 40 यूरो का शुल्क लिखा है।",
      "result": "जाँच भुगतान की गई अवधि समाप्त होने के **25 मिनट** बाद हुई। सूचना में **40 यूरो** माँगे गए हैं। भुगतान की अंतिम तारीख नहीं दी गई है।"
    },
    "visa": {
      "text": "वीज़ा आवेदन V-028\n\nआपका आवेदन स्वीकार नहीं किया जा सकता। पाँच रातों के ठहराव के लिए आपने केवल पहली तीन रातों का प्रमाण दिया है।",
      "result": "आवेदन **अस्वीकार** कर दिया गया है। पाँच में से तीन रातों का प्रमाण है। **दो रातों** के ठहराव का प्रमाण नहीं है। पत्र में आगे के कदम नहीं बताए गए हैं।"
    }
  },
  "bn": {
    "parking": {
      "text": "পার্কিং নোটিশ P-041\n\n১২ এপ্রিল টিকিটটি দুপুর ২টা পর্যন্ত বৈধ ছিল। পরীক্ষা করা হয় ২টা ২৫ মিনিটে। নোটিশে ৪০ ইউরো উল্লেখ করা হয়েছে।",
      "result": "টিকিটের মেয়াদ শেষ হওয়ার **২৫ মিনিট** পরে পরীক্ষা করা হয়। নোটিশে **৪০ ইউরো** চাওয়া হয়েছে। টাকা দেওয়ার শেষ তারিখ উল্লেখ নেই।"
    },
    "visa": {
      "text": "ভিসার আবেদন V-028\n\nআপনার আবেদন অনুমোদন করা যাচ্ছে না। পাঁচ রাত থাকার মধ্যে কেবল প্রথম তিন রাতের প্রমাণ দেওয়া হয়েছে।",
      "result": "আবেদন **প্রত্যাখ্যান** করা হয়েছে। পাঁচ রাতের মধ্যে তিন রাতের প্রমাণ রয়েছে। **দুই রাতের** প্রমাণ নেই। চিঠিতে পরবর্তী পদক্ষেপের কথা বলা হয়নি।"
    }
  },
  "zh": {
    "parking": {
      "text": "停车通知 P-041\n\n4月12日，停车票有效至下午2点。检查时间为下午2点25分。通知列出的金额为40欧元。",
      "result": "检查时，付费停车时间已结束**25分钟**。通知要求支付**40欧元**，但没有说明付款截止日期。"
    },
    "visa": {
      "text": "签证申请 V-028\n\n我们无法批准您的申请。您计划停留五晚，但提交的住宿证明仅涵盖前三晚。",
      "result": "申请已被**拒绝**。五晚的行程只提供了三晚的住宿证明，还缺**两晚**的证明。信中没有说明接下来该怎么办。"
    }
  }
};
  const getDemoForLang=type=>(examples[document.documentElement.lang.slice(0,2)]||examples.en)[type];
  // Only the existing example texts can produce an explanation here.
  function findExample(text) {
    return [getDemoForLang('parking'),getDemoForLang('visa')].find(d=>d.text===text.trim());
  }
  function fillExplanation(node,text) {
    node.replaceChildren();
    for(const raw of text.split(/\n+/)){
      const line=raw.trim();
      if(!line)continue;
      const part=document.createElement(line.startsWith('### ')?'h4':'p');
      const plain=line.replace(/^### /,'').replace(/^\* /,'• ').replace(/^\*\((.*)\)\*$/,'($1)');
      plain.split('**').forEach((str,i)=>{
        if(i%2===0)part.append(str);
        else{const strong=document.createElement('strong');strong.textContent=str;part.append(strong)}
      });
      node.append(part);
    }
  }
  function start(){
    const get=id=>document.getElementById(id);
    const lang=document.documentElement.lang.slice(0,2);
    const t=labels[lang]||labels.en;
    const box=get('sample-reader'),field=get('docText'),output=get('result'),explain=get('btnExplainAll');
    if(!box||!field||!output||!explain)return;
    get('sample-title').textContent=t[0];
    get('sample-help').textContent=t[1];
    get('label-paste').textContent=t[5];
    get('paste-hint').hidden=true;
    field.placeholder=t[5];
    explain.textContent=t[4];
    output.tabIndex=-1;
    output.dir='auto';field.dir='auto';
    output.style.overflowWrap='anywhere';
    field.style.fontSize='16px';
    field.style.minHeight='10rem';
    field.style.scrollMarginTop='5rem';
    output.style.scrollMarginTop='5rem';
    const back=document.createElement('button');
    back.type='button';back.className='btn secondary';back.textContent=t[8];back.hidden=true;
    back.onclick=()=>{field.focus({preventScroll:true});field.scrollIntoView({block:'center'})};
    output.after(back);
    const choices=Array.from(box.querySelectorAll('[data-sample]'));
    function change(){
      output.replaceChildren();back.hidden=true;
      get('result-title').hidden=true;
      const current=findExample(field.value);
      for(const button of choices){
        button.setAttribute('aria-pressed',String(!!current&&current===getDemoForLang(button.dataset.sample)));
      }
    }
    for(const [i,button] of choices.entries()){
      button.textContent=t[i+2];
      button.onclick=()=>{
        if(field.value.trim()&&!findExample(field.value)&&!window.confirm(t[6]))return;
        field.value=getDemoForLang(button.dataset.sample).text;
        change();field.scrollTop=0;
        explain.focus({preventScroll:true});field.scrollIntoView({block:'center'});
      };
    }
    field.addEventListener('input',change);
    get('btnLoad').addEventListener('click',change);
    explain.addEventListener('click',()=>{
      const sample=findExample(field.value);
      if(sample){
        fillExplanation(output,sample.result);
        get('result-title').textContent=t[7]+' · '+(sample===getDemoForLang('parking')?t[2]:t[3]);
      }else{
        get('result-title').textContent=t[0];
        output.textContent=t[1];
      }
      get('result-title').hidden=false;back.hidden=false;
      output.focus({preventScroll:true});output.scrollIntoView({block:'start'});
    });
    change();
  }
  if(document.readyState!=='complete')document.addEventListener('DOMContentLoaded',start);
  else start();
})();
