const imageSections = [
  {
    title: "recent launch",
    subtitle: "SXM-9 Mission",
    subtitle1: "",
    button: "WATCH",
    imageUrl: "https://spacex1-clone.netlify.app/assets/rocket-fire-D5D81tSi.jpg",
  },
  {
    title: "recent launch",
    subtitle: "Starlink Mission",
    subtitle1: "",
    button: "REWATCH",
    imageUrl: "https://spacex1-clone.netlify.app/assets/stars-DYuU5mOz.jpg",
  },
  {
    title: "recent launch",
    subtitle: "Starlink Mission",
    subtitle1: "",
    button: "REWATCH",
    imageUrl: "https://spacex1-clone.netlify.app/assets/Starlink-Bruuxwb4.jpg",
  },
  {
    title: "",
    subtitle: "ADVANCING HUMAN",
    subtitle1: "SPACEFLIGHT",
    button: "LEARN MORE",
    imageUrl: "https://spacex1-clone.netlify.app/assets/astronaut-PR2OUO69.jpg",
  },
  {
    title: "",
    subtitle: "TO MAKE LIFE",
    subtitle1: "MULTIPLANETARY",
    button: "LEARN MORE",
    imageUrl: "https://spacex1-clone.netlify.app/assets/launch-CIKREtYa.jpg",
  },
]

const Image = () => {
  return (
    <div className="container">
      {imageSections.map((value) => {
        return (

    <div  className="image_section" style={{backgroundImage:`url(${value.imageUrl})`}}>

        <div className="imagecontent">

            <h4>{value.title}</h4>

            <h1>{value.subtitle}<br />{value.subtitle1}</h1>

            <button>{value.button}</button>

        </div>
  </div>
        )
})}
      <footer className="footer">
        <p>SPACEX © 2024</p>
        <p>PRIVACY POLICY</p>
        <p>SUPPLIERS</p>
      </footer>
    </div>
  );
};

export default Image;
