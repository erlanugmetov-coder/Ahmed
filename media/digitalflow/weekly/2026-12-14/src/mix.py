import subprocess
M='/home/claude/ahmed/media/digitalflow/audio/brand_track.mp3'
def mix(video, out, dur, voices, sfx, mvol):
    # voices/sfx: list of (file, start_sec)
    ins=['-i',video,'-stream_loop','-1','-i',M]
    items=voices+sfx
    for f,_ in items: ins+=['-i',f]
    fl=[f'[1:a]atrim=0:{dur},volume={mvol},afade=t=in:d=0.4,afade=t=out:st={dur-1.2}:d=1.2[m]']
    labels=['[m]']
    for i,(f,s) in enumerate(items):
        idx=i+2; ms=int(s*1000)
        isv=i<len(voices)
        chain=f'[{idx}:a]aformat=sample_rates=44100:channel_layouts=stereo,'
        if isv: chain+='loudnorm=I=-14:TP=-1.5,volume=1.0,'
        chain+=f'adelay={ms}|{ms}[a{i}]'
        fl.append(chain); labels.append(f'[a{i}]')
    fl.append(''.join(labels)+f'amix=inputs={len(labels)}:normalize=0,alimiter=limit=0.95,atrim=0:{dur}[out]')
    cmd=['ffmpeg','-y','-v','error']+ins+['-filter_complex',';'.join(fl),'-map','0:v','-map','[out]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest',out]
    subprocess.run(cmd,check=True)
A='aud/'
mix('thu_v.mp4','thu_katalog.mp4',15,[],[('click.wav',t) for t in [4.9,5.9,7.5,9.1,10.3,12.3,13.4]],0.35)
mix('wed_v.mp4','wed_ari_proverjaet.mp4',17.6,[(A+'wed1.mp3',0.3),(A+'wed2.mp3',4.6),(A+'wed3.mp3',10.6)],[('blip.wav',t) for t in [5.6,6.9,8.2]],0.2)
mix('fri_v.mp4','fri_zhivoi_moment.mp4',16.5,[(A+'fri.mp3',12.8)],[('blip.wav',t) for t in [2.4,4.4,6.6,8.8,11.0]],0.24)
mix('sun_v.mp4','sun_itogi.mp4',9,[(A+'sun.mp3',0.3)],[('blip.wav',t) for t in [0.7,1.1,1.5,2.7]],0.2)
print('done')
