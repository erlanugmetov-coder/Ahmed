from builder import build
from specs import Y,G,END_RU,CH,c
det={'shots':[
 c('couple_c.png','close','yurt',cap='Когда из чата родни<br>пропало приглашение 🕵️',bub='Кто удалил?! 😱',side='r',tx=80),
 c('apa_c.png','full','yurt',cap='Апа ведёт следствие 🔍',bub='Всех на допрос! ☝️',side='r',tx=60),
 c('ata2_c.png','close','yurt',cap='Подозреваемый №1 🔍',bub='Я только «Аминь»<br>пишу 😌',side='r',tx=80),
 c('jubilar_sad_c.png','full','yurt',cap='Подозреваемый №2 🔍',bub='Меня вообще из чата<br>удалили! 😤',side='r',tx=80),
 c('apke_c.png','close','yurt',cap='Подозреваемый №3 🔍',bub='Я только стикер<br>отправила! 😲',side='r',tx=60),
 dict(type='chat',bg=G,title=CH,msgs=[('Ерик','Где приглашение? 🤔'),('Тётя Сауле','У меня тоже пропало!'),('Барашек','Бе-е 🐑')]),
 c('lamb_c.png','full','yardw',cap='Подозреваемый №4 🔍',bub='Я копытом нажал… 🐑',side='l',tx=150),
 c('qudagi_sad_c.png','close','yurt',bub='Я так и знала! 😤',side='r',tx=70),
 c('couple_c.png','full','yurt',bub='Что теперь<br>делать?! 😰',side='l',tx=150),
 dict(type='phone',bg=Y,cap='Отправь ссылку ещё раз 💌'),
 c('ata1_c.png','close','yurt',bub='Отправили —<br>дело закрыто 😌',side='r',tx=80),
 c('lamb_c.png','full','yardw',bub='А мне можно<br>приглашение? 🐑',side='l',tx=150),
],'end':{'chars':[('apke_relax_c.png','height:300px;left:-6px;bottom:-6px'),('kelin_c.png','height:300px;right:-10px;bottom:-6px')],'html':END_RU}}
if __name__=="__main__": build(det,"detektiv_ru.html")
