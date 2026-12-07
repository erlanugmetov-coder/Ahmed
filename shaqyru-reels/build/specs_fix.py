from builder import build
from specs import Y,G,SKY,END_RU,LINK as LRU,KEL as KRU,CH as CRU,c,ATA_L,LAMB_R,APKE_L,ATA_R
import specs_kz as K

# Дизайнер KZ — начинается с апке (RU начинается с пары)
den2_kz={'site':'site_kz','shots':[
 c('kelin_c.png','close','yurt',cap='Тойға 2 апта —<br>шақыру жоқ! 😱',capfs=36,captop=118),
 c('couple_c.png','full','yardw',bub='Дизайнер<br>«3 күн» деді! 😱',side='l',tx=150),
 c('apa_c.png','close','yurt',bub='Балам,<br>өзің жасайсың! ☝️',side='l',tx=150),
 c('kelin_c.png','full','yardw',bub='Өзім бе? Қалай? 🤔',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Шақыру қонақтарға<br>қазір-ақ жетеді 💌'),
 c('qudagi2_c.png','close','yurt',bub='Ой, қандай әдемі! 😍',side='r',tx=80),
 dict(type='chat',bg=G,title=K.CH,link=K.LINK,msgs=K.KEL),
 c('ata2_c.png','full','yardw',bub='Жарайсыңдар! 👏',side='r',tx=80),
 c('jubilar_c.png','close','hall',bub='Бәрі келді —<br>ешкім ұмытылмады! 👏',side='l',tx=160),
 c('apa_c.png','full','hall',bub='Үлгердік! 🥳',side='r',tx=60),
 dict(type='bus',bg='yardw',bigcap='Той<br>басталды! 🎉'),
 c('apke_relax_c.png','close','hall',bub='Енді шай ішуге<br>болады ☕',side='l',tx=180),
],'end':{'chars':[ATA_L,LAMB_R],'html':K.END_KZ}}

# Голубь RU — начинается с испуганного голубя (KZ начинался с апы)
golub_ru={'shots':[
 c('dove_tired_c.png','close','yardw',cap='Пригласить<br>ВСЕХ?! 😱',capfs=40,captop=118),
 c('apa_c.png','full','yurt',extra='dove_fly',dx=-80,bub='Всех, балам! ☝️',side='l',tx=120),
 c('kelin_c.png','close','yurt',bub='Апа, сейчас<br>всё проще! 📱',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Одна ссылка — для всех! 💌'),
 c('ata2_c.png','close','yardw',bub='И адрес есть —<br>не заблужусь! 📍',side='r',tx=80),
 dict(type='chat',bg=G,title=CRU,link=LRU,msgs=KRU),
 c('apke_c.png','close','yurt',bub='Келемін! ✅<br>Уже платье выбираю 💃',side='r',tx=60),
 dict(type='bus',bg='yardw',bigcap='Той<br>начался! 🎉'),
 c('qudagi2_c.png','close','hall',bub='Ой, какая красота! 😍',side='r',tx=80),
 c('ata2_c.png','full','hall',bub='Все пришли! 🥳',side='r',tx=80),
 c('apa_c.png','close','hall',bub='Никого<br>не забыли! ☝️',side='l',tx=150),
 c('dove_relax_c.png','full',SKY,bub='Я в отпуск! 😎',side='l',tx=150,sun=True),
],'end':{'chars':[APKE_L,ATA_R],'html':END_RU}}

if __name__=='__main__':
  build(den2_kz,'den2v5_kz.html');build(golub_ru,'golub9_ru.html')
