"""Fabrique une leçon vidéo de la Formation C2 : narration + horodatage.

Entrée  : un scénario JSON (src/vNN.fr.json) — scènes, gabarits, temps forts avec le texte narré.
Sortie  : public/formation-c2/videos/vNN.fr.mp3 (une seule piste) et vNN.fr.json (le scénario
          enrichi de l'heure de début `t` et de la durée `d` de chaque temps fort).

Chaque temps fort est synthétisé séparément (ElevenLabs), mis en cache par empreinte du texte,
puis les segments sont assemblés avec des silences : l'horodatage est donc exact, et corriger une
phrase ne refait (et ne refacture) que cette phrase.

  python construire.py src/v01.fr.json --voix <voice_id> --cache <dossier durable>
  python construire.py src/v01.fr.json --muet          (piste silencieuse, pour tester sans crédits)

La clé est lue dans la variable d'environnement ELEVENLABS_API_KEY. Jamais dans ce dépôt.
Champs d'un temps fort : say (texte affiché en sous-titre), tts (optionnel : graphie pour l'oreille,
ex. « C deux »), k (optionnel : élément révélé), pause (optionnel : silence après, en secondes).
"""
import argparse, hashlib, io, json, os, struct, subprocess, sys, urllib.request, urllib.error, wave

RATE = 44100
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass

def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()

def vers_pcm(chemin_mp3):
    """Décode en PCM 16 bits mono, coupe les silences de bord, normalise le volume."""
    cmd = [ffmpeg(), '-v', 'error', '-i', chemin_mp3, '-af',
           'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,'
           'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,'
           'loudnorm=I=-17:TP=-1.5:LRA=11',
           '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-']
    return subprocess.run(cmd, capture_output=True, check=True).stdout

def silence(sec):
    return b'\x00\x00' * int(RATE * sec)

def synthese(texte, voix, modele, reglages, cle, langue):
    corps = {'text': texte, 'model_id': modele, 'voice_settings': reglages}
    if langue: corps['language_code'] = langue
    req = urllib.request.Request(
        'https://api.elevenlabs.io/v1/text-to-speech/%s?output_format=mp3_44100_128' % voix,
        data=json.dumps(corps).encode('utf-8'),
        headers={'xi-api-key': cle, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        sys.exit('ElevenLabs a refusé (%s) : %s' % (e.code, e.read().decode('utf-8', 'replace')[:400]))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('source')
    ap.add_argument('--voix', default='')
    ap.add_argument('--modele', default='eleven_v3')
    ap.add_argument('--langue', default='')
    ap.add_argument('--cache', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cache'))
    ap.add_argument('--sortie', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'public', 'formation-c2', 'videos'))
    ap.add_argument('--muet', action='store_true')
    ap.add_argument('--stabilite', type=float, default=0.5)
    ap.add_argument('--style', type=float, default=0.3)
    ap.add_argument('--compter', action='store_true', help='affiche seulement le nombre de caractères à synthétiser')
    a = ap.parse_args()

    lecon = json.load(io.open(a.source, encoding='utf-8'))
    nom = os.path.splitext(os.path.basename(a.source))[0]          # v01.fr
    langue = a.langue or (nom.split('.')[-1] if '.' in nom else 'fr')
    os.makedirs(a.cache, exist_ok=True); os.makedirs(a.sortie, exist_ok=True)
    reglages = {'stability': a.stabilite, 'similarity_boost': 0.8, 'style': a.style, 'use_speaker_boost': True}
    cle = os.environ.get('ELEVENLABS_API_KEY', '')

    total = neufs = 0
    for sc in lecon['scenes']:
        for b in sc['beats']:
            texte = b.get('tts') or b['say']
            b['_h'] = hashlib.sha1(('%s|%s|%s|%s|%s' % (a.voix, a.modele, a.stabilite, a.style, texte)).encode('utf-8')).hexdigest()[:20]
            total += len(texte)
            if not os.path.exists(os.path.join(a.cache, b['_h'] + '.mp3')): neufs += len(texte)
    print('%s : %d scènes, %d temps forts, %d caractères (%d à synthétiser)' % (nom, len(lecon['scenes']), sum(len(s['beats']) for s in lecon['scenes']), total, 0 if a.muet else neufs))
    if a.compter: return
    if not a.muet and neufs and not (cle and a.voix): sys.exit('Il faut ELEVENLABS_API_KEY et --voix (ou --muet).')

    pcm = bytearray(silence(0.7)); t = 0.7
    for si, sc in enumerate(lecon['scenes']):
        for bi, b in enumerate(sc['beats']):
            texte = b.get('tts') or b['say']
            if a.muet:
                seg = silence(max(1.2, len(texte) / 15.5))
            else:
                f = os.path.join(a.cache, b['_h'] + '.mp3')
                if not os.path.exists(f):
                    son = synthese(texte, a.voix, a.modele, reglages, cle, langue)  # synthèse d'abord : un refus ne laisse pas de fichier vide
                    io.open(f, 'wb').write(son)
                    print('  +', texte[:70])
                seg = vers_pcm(f)
            dernier = bi == len(sc['beats']) - 1
            pause = b.get('pause', 1.0 if dernier else 0.4)
            b['t'] = round(t, 2); b['d'] = round(len(seg) / 2 / RATE, 2)
            pcm += seg + silence(pause); t += len(seg) / 2 / RATE + pause
            b.pop('_h', None); b.pop('tts', None); b.pop('pause', None)
    pcm += silence(0.6); t += 0.6
    lecon['duree'] = round(t, 2); lecon['audio'] = '/formation-c2/videos/%s.mp3' % nom

    wav = os.path.join(a.cache, nom + '.wav')
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(bytes(pcm))
    mp3 = os.path.join(a.sortie, nom + '.mp3')
    subprocess.run([ffmpeg(), '-v', 'error', '-y', '-i', wav, '-c:a', 'libmp3lame', '-b:a', '64k', '-ac', '1', mp3], check=True)
    os.remove(wav)
    io.open(os.path.join(a.sortie, nom + '.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(lecon, ensure_ascii=False, separators=(',', ':')))
    print('OK %s (%d min %02d s, %.1f Mo)' % (mp3, t // 60, t % 60, os.path.getsize(mp3) / 1e6))

if __name__ == '__main__':
    main()
