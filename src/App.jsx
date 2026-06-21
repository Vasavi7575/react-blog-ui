import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PostCard from './components/PostCard';
import SearchBar from './components/SearchBar';
import posts from './data/posts.json';

export default function App() {
 const [searchTerm,setSearchTerm]=useState('');
 const [category,setCategory]=useState('All');

 const filtered=posts.filter(post=>
   post.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
   (category==='All' || post.category===category)
 );

 return (
  <>
   <Header/>
   <div className="controls">
    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
    <select value={category} onChange={e=>setCategory(e.target.value)}>
      <option>All</option><option>React</option><option>JavaScript</option><option>CSS</option>
    </select>
   </div>
   <div className="container">
    {filtered.map(post=><PostCard key={post.id} post={post}/>)}
   </div>
   <Footer/>
  </>
 );
}