import { useEffect, useState } from "react";
import Axios from "axios";
import { saveAs } from "file-saver";
import "./tailwind.css";
import { Header } from "./Header";

function App() {
  const [waifuPic, setWaifuPic] = useState("");
  const [waifuType, setWaifuType] = useState("");
  const [waifuCategory, setWaifuCategory] = useState("");

  const downloadImage = () => {
    saveAs(waifuPic, "image.jpg");
  };

  useEffect(() => {
    setWaifuPic("https://waifu.pics/favicon.png");
  }, []);

  const getWaifuType = (event) => {
    setWaifuType(event.target.value);
    setWaifuCategory("");
  };

  const getWaifuCategory = (event) => {
    setWaifuCategory(event.target.value);
  };

  function getWaifu() {
    Axios.get(`https://api.waifu.pics/${waifuType}/${waifuCategory}`).then(
      (response) => {
        setWaifuPic(response.data.url);
      }
    );
  }
  

  return (
    <>
      <Header />
      <div className="flex w-full justify-center items-center h-full">
        {/* cover page */}
        <div className="flex flex-col justify-center items-center w-full mt-16">
          {/* waifu card */}
          <div className="flex flex-col justify-start items-end border rounded-2xl shadow-2xl shadow-[#f6339a]">
            {/* img parent */}
            <div className="flex border-b-[1px] relative border-solid w-[266px] h-[258px] rounded-[16px_16px_0px_0px]">
              <img
                src={waifuPic}
                alt="waifu"
                className="rounded-[16px_16px_0px_0px] w-full h-full object-top object-cover"
              />
            </div>
            {/* Down of card */}
            <div className="flex flex-col justify-start items-start w-full p-2">
              <h1 className="text-[20px] text-left text-pink-500 font-bold">
                Congratulations!
              </h1>
              <p className="text-pink-400 max-w-[250px]">
                You got a new waifu picture. Now you can download it! If you
                don't like it , you can try agian with "GET" button
              </p>
              <div className="flex w-full justify-end p-2">
                <button
                  onClick={downloadImage}
                  className="bg-pink-600 px-3 py-2 rounded-[9px] text-[#fbfbfb] cursor-pointer"
                >
                  Download
                </button>
              </div>
            </div>
          </div>
          {/* Selecting waifu types */}
          <div className="flex flex-wrap max-w-full gap-3 p-2 justify-center items-center">
            <select
              className="bg-white shadow shadow-pink-300 px-4 py-2 rounded-[8px] flex justify-center items-center"
              name="type"
              id="type"
              onChange={getWaifuType}
              value={waifuType}
            >
              <option value="">Select your type</option>
              <option value="nsfw">+18 waifu</option>
              <option value="sfw">normal waifu</option>
            </select>
            {waifuType === "nsfw" && (
              <select
                className="bg-white shadow shadow-pink-300 px-4 py-2 rounded-[8px] flex justify-center items-center"
                name="category-nsfw"
                id="category-nsfw"
                onChange={getWaifuCategory}
              >
                <option value="">Select your category</option>
                <option value="waifu">waifu</option>
                <option value="neko">neko</option>
                <option value="trap">trap</option>
                <option value="blowjob">blowjob</option>
              </select>
            )}
            {waifuType === "sfw" && (
              <select
                className="bg-white shadow shadow-pink-300 px-4 py-2 rounded-[8px] flex justify-center items-center"
                name="category-sfw"
                id="category-sfw"
                onChange={getWaifuCategory}
              >
                <option value="">Select your category</option>
                <option value="waifu">waifu</option>
                <option value="neko">neko</option>
                <option value="shinobu">shinobu</option>
                <option value="awoo">awoo</option>
                <option value="smile">smile</option>
              </select>
            )}
          </div>
          {waifuCategory && (
            <button
              onClick={getWaifu}
              className="bg-pink-500 px-3 py-2 rounded-[9px] text-[#fbfbfb] cursor-pointer"
            >
              Get waifu!
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
