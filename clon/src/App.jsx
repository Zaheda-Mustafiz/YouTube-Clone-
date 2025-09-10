import { useState } from 'react'
import{BrowserRouter,Routes , Route } from'react-router-dom';
import {Box} from'@mui/material';
import './App.css'
import {Navbar,SearchFeed, ChannelDetail, Feed} from './Components';
import VideoDetails from './Components/VideoDetails';

function App() {
  
return (
      <BrowserRouter>
      <Box sx={{backgroundColor:'#000'}}>
        <Navbar/>
        <Routes>
          <Route path="/" exact element={<Feed />}/>
            <Route index element={<Feed />} />
            <Route path="/video/:id" element={<VideoDetails />} />
            <Route path="/Channel/:id" element={<ChannelDetail />} />
            <Route path="/Search/:SearchTerm" element={<SearchFeed />} />
            
          
        </Routes>
        </Box>
      </BrowserRouter>
    );
}

export default App 

