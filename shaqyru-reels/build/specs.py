from builder import build
Y='linear-gradient(160deg,#fff1d6,#ffd6a5)';G='linear-gradient(160deg,#a1ffce,#2fbf71)';SKY='linear-gradient(180deg,#4fc3f7,#b3e5fc)'
END_RU='''<div class="cap" id="E3" style="top:80px;font-size:32px">Создайте приглашение</div>
 <div class="cap" id="TOI" style="top:125px;font-size:104px;color:#ffd84d">САМИ</div>
 <div class="cap" id="UP" style="top:265px;font-size:27px">👆 Ссылка в шапке<br>профиля</div>
 <div class="cap" id="SLOG" style="top:340px;font-size:50px;color:#ffd84d">Тойға кел! 💌</div>'''
ATA_L=('ata1_c.png','height:290px;left:-10px;bottom:-6px');LAMB_R=('lamb_c.png','width:190px;right:10px;bottom:20px')
APKE_L=('apke_relax_c.png','height:300px;left:-6px;bottom:-6px');ATA_R=('ata1_c.png','height:290px;right:-10px;bottom:-6px')
LINK='💌 Свадьба · Ерлан & Айнаш'
KEL=[('Апа','Келемін ✅'),('Дядя Нурлан','Придём ✅ Рахмет!'),('Тётя Сауле','И карта есть! 📍')]
CH='👨‍👩‍👧‍👦 Родня · 214 участников'
def c(img,mode,bg,**k):d=dict(type='char',img=img,mode=mode,bg=bg);d.update(k);return d
golub={'shots':[
 c('apa_c.png','close','yurt',bub='Пригласи ВСЕХ<br>родственников! ☝️',side='l',tx=150),
 c('apa_c.png','full','yurt',extra='dove_fly',dx=-80),
 c('dove_tired_c.png','close','yardw',bub='Всю родню?! 😱',side='r',tx=150),
 c('dove_tired_c.png','full','yardw',extra='walk'),
 c('kelin_c.png','close','yurt',bub='Апа, сейчас<br>всё проще! 📱',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Одна ссылка — для всех! 💌'),
 c('ata2_c.png','close','yardw',bub='И адрес есть —<br>не заблужусь! 📍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=KEL),
 c('apke_c.png','close','yurt',bub='Келемін! ✅<br>Уже платье выбираю 💃',side='r',tx=60),
 dict(type='bus',bg='yardw',bigcap='Той<br>начался! 🎉'),
 c('qudagi2_c.png','close','hall',bub='Ой, какая красота! 😍',side='r',tx=80),
 c('dove_relax_c.png','full',SKY,bub='Я в отпуск! 😎',side='l',tx=150,sun=True),
],'end':{'chars':[APKE_L,ATA_R],'html':END_RU}}
den1={'shots':[
 c('apke_c.png','close','yurt',cap='Когда в чате родни<br>127 сообщений 😱'),
 c('apke_c.png','full','yurt',bub='«Родня» опять<br>что-то пишет… 😩',side='r',tx=60),
 dict(type='chat',bg=G,title=CH,msgs=[('Апа','Когда той? 🤨'),('Дядя Нурлан','Где адрес?'),('Тётя Сауле','Во сколько?!'),('Ерик','Мне не прислали 😤'),('Апа','Почему никто не отвечает?!')]),
 c('jubilar_sad_c.png','close','yardw',bub='Мне опять<br>не прислали! 😤',side='l',tx=160),
 c('couple_c.png','full','yardw',bub='Кому отправили?! 😰',side='l',tx=150),
 c('couple_c.png','close','yardw',bub='Кому НЕ<br>отправили?! 😵',side='r',tx=80),
 c('kelin_c.png','full','yurt',bub='Отправьте всем<br>одну ссылку! 📱',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Одна ссылка — для всех! 💌'),
 c('qudagi2_c.png','close','yurt',bub='Ой, какая красота! 😍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=KEL),
 c('ata2_c.png','full','yardw',bub='Вот теперь<br>всё понятно! 👍',side='r',tx=80),
 c('apke_relax_c.png','close','yurt',bub='Наконец-то<br>тишина ☕',side='l',tx=180),
],'end':{'chars':[ATA_L,LAMB_R],'html':END_RU}}
den2={'shots':[
 c('couple_c.png','close','yardw',cap='Когда той через 2 недели,<br>а приглашений нет 😱'),
 c('couple_c.png','full','yardw',bub='Дизайнер сказал —<br>3 дня! 😱',side='l',tx=150),
 c('apke_c.png','close','yurt',bub='А гости ещё<br>не знают! 😵',side='r',tx=60),
 c('apa_c.png','full','yurt',bub='Балам,<br>сделай сам! ☝️',side='r',tx=60),
 c('kelin_c.png','close','yardw',bub='Сама? А как? 🤔',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Готово — и красиво! 💌'),
 c('qudagi2_c.png','close','yurt',bub='Ой, какая красота! 😍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=KEL),
 c('ata2_c.png','full','yardw',bub='Молодцы! 👏',side='r',tx=80),
 c('jubilar_c.png','close','hall',bub='Все пришли —<br>никого не забыли! 👏',side='l',tx=160),
 dict(type='bus',bg='yardw',bigcap='Той<br>начался! 🎉'),
 c('apke_relax_c.png','close','hall',bub='Теперь можно<br>и чай попить ☕',side='l',tx=180),
],'end':{'chars':[ATA_L,LAMB_R],'html':END_RU}}
if __name__=="__main__": build(golub,"golub8_ru.html");build(den1,"den1v4_ru.html");build(den2,"den2v4_ru.html")
#build(golub,'golub8_ru.html');build(den1,'den1v4_ru.html');build(den2,'den2v4_ru.html')
