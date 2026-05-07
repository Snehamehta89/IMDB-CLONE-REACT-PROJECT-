import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import { Layout } from './Components/Layout'
import './Components/Main.css'

// Existing pages
import { Homepage } from './Components/Homepage'
import { Menu } from './Components/Menu'
import { SignIn } from './Components/SignIn'
import { WatchList } from './Components/WatchList'

// Movies pages
import { ReleaseCalendar } from './Components/Movies/ReleaseCalendar'
import { Top250Movies } from './Components/Movies/Top250movies'
import { MostPopularMovies } from './Components/Movies/MostPopularMovies'
import { BrowseMoviesByGenre } from './Components/Movies/BrowseMoviesByGenre'
import { TopBoxOffice } from './Components/Movies/TopBoxOffice'
import { ShowtimesAndTickets } from './Components/Movies/ShowtimesAndTickets'

// TV pages
import { WhatsOnTV } from './Components/TV/WhatsOnTV'
import { Top250TVShows } from './Components/TV/Top250TVShows'
import { MostPopularTVShows } from './Components/TV/MostPopularTVShows'
import { BrowseTVShowsByGenre } from './Components/TV/BrowseTVShowsByGenre'
import { TVNews } from './Components/TV/TVNews'

// Watch pages
import { WhatToWatch } from './Components/Watch/WhatToWatch'
import { LatestTrailers } from './Components/Watch/LatestTrailers'

// Awards pages
import { Oscars } from './Components/Awards/Oscars'
import { AwardsCentral } from './Components/Awards/AwardsCentral'

// Celebs pages
import { BornToday } from './Components/Celebs/BornToday'
import { MostPopularCelebs } from './Components/Celebs/MostPopularCelebs'
import { CelebrityNews } from './Components/Celebs/CelebrityNews'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='bg-dark'>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route path="/" element={<Homepage/>}></Route>
          <Route path="/Homepage" element={<Homepage/>}></Route>
          <Route index element={<Homepage/>}></Route>
          <Route path="/SignIn" element={<SignIn/>}></Route>
          <Route path="/WatchList" element={<WatchList/>}></Route>
          <Route path="/Menu" element={<Menu/>}></Route>
          
          {/* Movies Routes */}
          <Route path="/movie/ReleaseCalendar" element={<ReleaseCalendar/>}></Route>
          <Route path="/movie/Top250movies" element={<Top250Movies/>}></Route>
          <Route path="/movie/MostPopularMovies" element={<MostPopularMovies/>}></Route>
          <Route path="/movie/BrowseMoviesByGenre" element={<BrowseMoviesByGenre/>}></Route>
          <Route path="/TopBoxOffice" element={<TopBoxOffice/>}></Route>
          <Route path="/ShowtimesAndTickets" element={<ShowtimesAndTickets/>}></Route>

          {/* TV Routes */}
          <Route path="/tv/WhatsOnTV" element={<WhatsOnTV/>}></Route>
          <Route path="/tv/Top250TVShows" element={<Top250TVShows/>}></Route>
          <Route path="/tv/MostPopularTVShows" element={<MostPopularTVShows/>}></Route>
          <Route path="/tv/BrowseTVShowsByGenre" element={<BrowseTVShowsByGenre/>}></Route>
          <Route path="/tv/TVNews" element={<TVNews/>}></Route>

          {/* Watch Routes */}
          <Route path="/watch/WhatToWatch" element={<WhatToWatch/>}></Route>
          <Route path="/watch/LatestTrailers" element={<LatestTrailers/>}></Route>

          {/* Awards Routes */}
          <Route path="/awards/Oscars" element={<Oscars/>}></Route>
          <Route path="/awards/AwardsCentral" element={<AwardsCentral/>}></Route>

          {/* Celebs Routes */}
          <Route path="/celebs/BornToday" element={<BornToday/>}></Route>
          <Route path="/celebs/MostPopularCelebs" element={<MostPopularCelebs/>}></Route>
          <Route path="/celebs/CelebrityNews" element={<CelebrityNews/>}></Route>

        </Route>
      </Routes>
    </BrowserRouter>
    </div>
  </StrictMode>,
)
