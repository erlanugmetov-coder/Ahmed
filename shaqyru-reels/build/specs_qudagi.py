from builder import build
from specs import Y,G,END_RU,LINK,CH,c
qudagi={'shots':[
 c('qudagi_sad_c.png','close','yurt',cap='Почему құдағи<br>обиделась? 😤',capfs=36,captop=110,btop=225,bub='А меня что,<br>не пригласили?! 😤',side='r',tx=70),
 c('couple_c.png','full','yardw',bub='Мы же всем<br>звонили! 😰',side='l',tx=150),
 c('apa_c.png','close','yurt',bub='Кому звонили —<br>кому забыли! ☝️',side='l',tx=150),
 c('jubilar_sad_c.png','full','yurt',bub='Даже я узнал<br>последним?! 😤',side='r',tx=80),
 c('kelin_c.png','close','yurt',bub='Одна ссылка —<br>и все в курсе! 📱',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Все получат сразу! 💌'),
 c('ata2_c.png','full','yurt',bub='И сватам<br>отправили! 👍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=[('Құдағи','Келемін! ✅ Рахмет!'),('Дядя Нурлан','Придём ✅'),('Тётя Сауле','И карта есть! 📍')]),
 c('apke_c.png','close','yurt',bub='Құдағи первая<br>ответила?! 😲',side='r',tx=60),
 dict(type='bus',bg='yardw',bigcap='Той<br>начался! 🎉'),
 c('qudagi2_c.png','close','hall',bub='А я первая<br>пришла! 😄',side='r',tx=80),
 c('lamb_c.png','full','hall',bub='А меня пригласили? 🐑',side='l',tx=150),
],'end':{'chars':[('ata1_c.png','height:290px;left:-10px;bottom:-6px'),('kelin_c.png','height:300px;right:-10px;bottom:-6px')],'html':END_RU}}
if __name__=="__main__": build(qudagi,"qudagi_ru.html")
