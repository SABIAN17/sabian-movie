const express=require('express');const cors=require('cors');const app=express();const PORT=process.env.PORT||4000;const TOKEN=process.env.TMDB_READ_TOKEN;
app.use(cors({origin:(origin,cb)=>{const allowed=process.env.CLIENT_ORIGIN;if(!origin||!allowed||origin===allowed)return cb(null,true);return cb(new Error('Origin tidak diizinkan'))}}));
async function tmdb(path){if(!TOKEN)throw Error('TMDB_READ_TOKEN belum diatur di environment server');const r=await fetch('https://api.themoviedb.org/3'+path,{headers:{Authorization:'Bearer '+TOKEN,Accept:'application/json'}});if(!r.ok)throw Error('TMDB API error '+r.status);return r.json()}
app.get('/health',(req,res)=>res.json({ok:true,service:'SABIAN MOVIE API'}));
app.get('/movies/trending',async(req,res)=>{try{res.json(await tmdb('/trending/movie/week?language=id-ID'))}catch(e){res.status(500).json({error:e.message})}});
app.get('/movies/search',async(req,res)=>{try{res.json(await tmdb('/search/movie?language=id-ID&query='+encodeURIComponent(req.query.q||'')))}catch(e){res.status(500).json({error:e.message})}});
app.get('/movies/:id',async(req,res)=>{if(!/^\\d+$/.test(req.params.id))return res.status(400).json({error:'ID tidak valid'});try{res.json(await tmdb('/movie/'+req.params.id+'?language=id-ID'))}catch(e){res.status(500).json({error:e.message})}});
app.listen(PORT,()=>console.log('SABIAN MOVIE API listening on '+PORT));