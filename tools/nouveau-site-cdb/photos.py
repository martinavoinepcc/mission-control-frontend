import sys,os
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
team = {'marie-josee-blanchette':(4,3),'ariane-dore':(13,14),'marie-eve-hygieniste':(11,12),'sydjie':(10,None),
 'marisol':(9,None),'karine':(17,None),'marie-eve-assistante':(5,6),'rosie':(1,2),'sandra':(8,7),'laurence':(15,16)}
def save(i, name, widths, q=78):
    im = Image.open(os.path.join(src, f'p{i}.jpg')).convert('RGB')
    for w in widths:
        r = im if im.width <= w else im.resize((w, round(im.height*w/im.width)), Image.LANCZOS)
        r.save(os.path.join(out, f'{name}-{w}.webp'), 'WEBP', quality=q, method=6)
for n,(a,b) in team.items():
    save(a, f'equipe/{n}', [800,480])
    if b: save(b, f'equipe/{n}-alt', [800,480])
groups = {'hero-blanchette':44,'equipe-gala':41,'equipe-gala-2':43,'equipe-gala-nb':42,'equipe-groupe':33,'equipe-groupe-assise':46,
 'equipe-groupe-assise-2':45,'equipe-arche':35,'equipe-arche-nb':34,'duo-assistantes':36,'duo-secretaires':37,'duo-dentistes':38,
 'blanchette-blanc':26,'blanchette-fenetre':28,'blanchette-bureau':25,'blanchette-table':24,'equipe-groupe-nb':30,'equipe-gala-3':39}
for n,i in groups.items():
    save(i, n, [1024,640])
