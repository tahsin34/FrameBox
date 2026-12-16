import { items } from "../data/items";
 function Home(){
  return(
    <div>
      <h1>FrameBox</h1>
      <p>Welcome to FrameBox! Here you can browse and search movies you love.</p>
      <p>Total Movies in collection: {items.length}</p>
    </div>
  );
 }
 export default Home;
