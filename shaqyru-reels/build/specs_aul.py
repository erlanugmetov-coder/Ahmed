from builder import build
from specs import Y,G,END_RU,LINK,c
aul={'shots':[
 c('ata2_c.png','close','yurt',cap='Когда ата научился<br>пересылать 😅',bub='Всем переслал! 😌',side='r',tx=80),
 dict(type='chat',bg=G,title='🏡 Аул · 1 500 участников',link=LINK,msgs=[('Болат','Келемін! ✅'),('Гульназ апай','Келеміз, 12 человек! ✅'),('Ерик','Біз де келеміз! ✅')]),
 c('couple_c.png','full','yurt',bub='Ата, кому вы<br>отправили?! 😱',side='l',tx=150),
 c('apa_c.png','close','yurt',bub='Всему аулу?! ☝️',side='l',tx=150),
 dict(type='phone',bg=Y,cap='Как тут не прийти? 💌'),
 dict(type='bus',bg='yardw',bigcap='Автобус<br>№1 🚌'),
 c('jubilar_oops_c.png','close','hall',bub='Столов<br>не хватит! 😅',side='r',tx=80),
 c('kelin_c.png','full','hall',bub='Ещё три автобуса<br>едут! 📱',side='r',tx=80),
 c('apke_c.png','close','hall',bub='Я половину<br>не знаю! 😲',side='r',tx=60),
 dict(type='bus',bg='yardw',bigcap='Автобус<br>№5 😂'),
 c('ata1_c.png','close','hall',bub='Той — для всех,<br>балам 😌',side='r',tx=80),
 c('lamb_c.png','full','hall',bub='Я тоже из аула! 🐑',side='l',tx=150),
],'end':{'chars':[('apke_relax_c.png','height:300px;left:-6px;bottom:-6px'),('kelin_c.png','height:300px;right:-10px;bottom:-6px')],'html':END_RU}}
if __name__=="__main__": build(aul,"aul_ru.html")
