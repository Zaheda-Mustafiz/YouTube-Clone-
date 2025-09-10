import React from 'react'
import { Stack,Box } from '@mui/material';


import { ChannelCard,  Videocard } from "./";
import Loader from './Loader';

const Videos = ({ videos, direction }) => {
  if(!videos?.length) return <Loader />;
  
  return (
    <Stack direction={direction || "row"} flexWrap="wrap" justifyContent="start" alignItems="start" gap={2}>
      {videos.map((item, idx) => (
        <Box key={idx}>
          {item.id.videoId && <Videocard video={item} /> }
          {item.id.channelId && <ChannelCard ChannelDetail={item} />}
        </Box>
      ))}
    </Stack>
  );
}

export default Videos;