import { useContext } from "react";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    appDirection,
  } = useContext(Context);

  const isRtl = appDirection === "rtl";
  return (
    <div className="flex-1 min-h-screen pb-[15vh] relative ">
      <div className="nav flex items-center justify-between text-xl p-5 text-[#585858] ">
        <p>Gemini</p>
        <img
          className="w-10 rounded-full"
          src={assets.user_icon}
          alt="user-icon"
        />
      </div>
      <div className="main-container max-w-[900px] m-auto ">
        {!showResult ? (
          <>
            <div className="greet mx-12 my-0 text-5xl text-[#c4c7c5] p-5 ">
              <p>
                <span className="bg-linear-to-r from-[#4b90ff] to-[#ff5546] bg-clip-text text-transparent">
                  Hello, Reza.
                </span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards   hidden sm:grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] p-5  sm:gap-4">
              <div className="card h-50 p-3 bg-[#f0f4f9] rounded-xl relative cursor-pointer hover:bg-[#dfe4ea]">
                <p className="text-[#585858] text-lg">
                  Suggest beautiful place to see on an upcoming road trip
                </p>
                <img
                  className="w-9 p-1 absolute bg-white rounded-xl bottom-2.5 right-2.5"
                  src={assets.compass_icon}
                  alt="compass-icon"
                />
              </div>

              <div className="card h-50 p-3 bg-[#f0f4f9] rounded-xl relative cursor-pointer hover:bg-[#dfe4ea]">
                <p className="text-[#585858] text-lg">
                  Briefly summarize this concept: urban planning
                </p>
                <img
                  className="w-9 p-1 absolute bg-white rounded-xl bottom-2.5 right-2.5"
                  src={assets.bulb_icon}
                  alt="bulb-icon"
                />
              </div>

              <div className="card h-50 p-3 bg-[#f0f4f9] rounded-xl relative cursor-pointer hover:bg-[#dfe4ea]">
                <p className="text-[#585858] text-lg">
                  Brainstorm team bonding activities for our work retreat
                </p>
                <img
                  className="w-9 p-1 absolute bg-white rounded-xl bottom-2.5 right-2.5"
                  src={assets.message_icon}
                  alt="message-icon"
                />
              </div>
              <div className="card h-50 p-3 bg-[#f0f4f9] rounded-xl relative cursor-pointer hover:bg-[#dfe4ea]">
                <p className="text-[#585858] text-lg">
                  Improve the readability of the following code
                </p>
                <img
                  className="w-9 p-1 absolute bg-white rounded-xl bottom-2.5 right-2.5"
                  src={assets.code_icon}
                  alt="code-icon"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="result px-12 max-h-[70vh] overflow-y-scroll scrollbar-hide">
            <div
              className={`result-title my-10 flex items-center gap-5 ${
                isRtl ? "flex-row-reverse" : ""
              }`}
            >
              <img
                className="w-10 rounded-full "
                src={assets.user_icon}
                alt="user-icon"
              />
              <p className={`${isRtl ? "flex-row-reverse" : ""}`}>
                {recentPrompt}
              </p>
            </div>
            <div
              className={`result-data flex items-start gap-5 ${
                isRtl ? "flex-row-reverse" : ""
              } `}
            >
              <img
                className="w-10 rounded-full"
                src={assets.gemini_icon}
                alt="gemini-icon"
              />
              {loading ? (
                <div className="loader w-full flex-col gap-2.5">
                  <hr className=" rounded border-none text-[#f6f7f8] bg-[linear-gradient(to_right,#9ed7ff,#ffffff,#9ed7ff)] bg-[800px_50px] bg-[#f6f7f8] h-5 my-1 " />
                  <hr className=" rounded border-none text-[#f6f7f8] bg-[linear-gradient(to_right,#9ed7ff,#ffffff,#9ed7ff)] bg-[800px_50px] bg-[#f6f7f8] h-5 my-1 " />
                  <hr className=" rounded border-none text-[#f6f7f8] bg-[linear-gradient(to_right,#9ed7ff,#ffffff,#9ed7ff)] bg-[800px_50px] bg-[#f6f7f8] h-5 my-1 " />
                </div> // for show result with out any html tags
              ) : (
                <p
                  className="text-base font-light leading-relaxed } "
                  dangerouslySetInnerHTML={{ __html: resultData }}
                ></p>
              )}
            </div>
          </div>
        )}

        {/* -----MAIN -BOTTOM------ */}
        <div className="main-bottom absolute bottom-0 w-full max-w-[900px] py-5 m-auto">
          <div className=" search-box flex  items-center justify-between gap-5 bg-[#f0f4f9]  sm:px-2.5 py-5 rounded-4xl">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              className=" bg-transparent border-none outline-none px-2 py-1 text-lg text-[#585858] flex-none w-[150px] sm:w-2/3"
              placeholder="Enter a prompt here "
              // enter use
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onSent();
                }
              }}
            />
            <div className="flex items-center  gap-3">
              <img
                className=" flex w-5 cursor-pointer"
                src={assets.gallery_icon}
                alt="gallery-icon"
              />
              <img
                className=" flex w-5 cursor-pointer"
                src={assets.mic_icon}
                alt="mic-icon"
              />
              {input ? (
                <img
                  onClick={() => onSent()}
                  className="w-5 flex cursor-pointer "
                  src={assets.send_icon}
                  alt="send-icon"
                />
              ) : null}
            </div>
          </div>
          <p className="bottom-info text-sm mx-auto my-4 text-center font-light ">
            Gemini Clone v1 Developed By Reza Hosseini S
          </p>
        </div>
      </div>
    </div>
  );
};
export default Main;
