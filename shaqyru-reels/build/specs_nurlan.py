from builder import build
from specs import Y,G,END_RU,CH,c
nurlan={'site':'site_date','shots':[
 c('jubilar_c.png','close','hall',cap='Пришёл на той<br>раньше всех 😎',capfs=36,captop=110,btop=225,bub='Я первый! 😎',side='l',tx=160),
 c('lamb_c.png','full','hall',bub='Вы тоже рано? 🐑',side='l',tx=150),
 c('jubilar_oops_c.png','close','hall',bub='А где все?.. 🤔',side='r',tx=80),
 c('apa_c.png','full','yurt',bub='Той через неделю! ☝️',side='r',tx=60),
 c('apke_c.png','close','yurt',bub='Нурлан уже<br>на тое?! 😲',side='r',tx=60),
 dict(type='chat',bg=G,title=CH,msgs=[('Апке','Нурлан уже на тое 😂'),('Ерик','На неделю раньше? 😄'),('Тётя Сауле','Приглашение-то открывал? 🤭')]),
 c('jubilar_oops_c.png','full','hall',bub='Ссылку я…<br>не открыл 😅',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Дата и отсчёт — внутри 📅',frames=[55,88]),
 c('ata2_c.png','close','yurt',bub='Ссылку открывать<br>надо, балам 😌',side='r',tx=80),
 c('jubilar_c.png','full','hall',cap='Через неделю… 📅',bub='Теперь вовремя! 👍',side='l',tx=150),
 c('qudagi2_c.png','close','hall',bub='Нурлан, опять<br>первый? 😄',side='r',tx=80),
 c('lamb_c.png','full','hall',bub='А я тут с прошлой<br>недели 🐑',side='l',tx=150),
],'end':{'chars':[('ata1_c.png','height:290px;left:-10px;bottom:-6px'),('kelin_c.png','height:300px;right:-10px;bottom:-6px')],'html':END_RU}}
if __name__=="__main__": build(nurlan,"nurlan_ru.html")
