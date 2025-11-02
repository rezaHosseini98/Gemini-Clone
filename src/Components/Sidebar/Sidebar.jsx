import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const [expended, setExpended] = useState(false);
  const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    // //////////////////////////top///////////
    <div className="">
      <div className="min-h-screen inline-flex flex-col justify-between bg-[#f0f4f9] py-[10px] px-[20px] ">
        <div>
          <img
            onClick={() => setExpended((prev) => !prev)}
            className="w-5 ml-2.5 cursor-pointer"
            src={assets.menu_icon}
            alt="menu-icon"
          />
          <div
            onClick={() => newChat()}
            className="new-chat mt-12 inline-flex items-center gap-2.5 px-2.5 py-3 bg-[#e6eaf1] rounded-4xl  text-sm text-gray-500  cursor-pointer"
          >
            <img className="w-5" src={assets.plus_icon} alt="plus-icon" />
            {expended ? <p> New Chat</p> : null}
          </div>
          {expended ? (
            <div className="recent flex-col ">
              <p className=" mt-7 mb-5 ">Recent</p>
              {prevPrompts.map((item, index) => {
                return (
                  <div
                    onClick={() => loadPrompt(item)}
                    className="recent-entry flex items-start gap-2.5 p-2.5 pr-10 rounded-4xl text-sm text-[#282828] cursor-pointer hover:bg-[#e2e6eb]"
                  >
                    <img
                      className="w-5"
                      src={assets.message_icon}
                      alt="message-icon"
                    />
                    <p>{item.slice(0, 18)}...</p>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
        {/* -------------bottom ------------*/}
        <div className="flex flex-col gap-2.5 ">
          <div className="flex hover:bg-[#e2e6eb] p-1.5 pr-2 rounded-4xl cursor-pointer text-sm">
            <img
              className="w-5"
              src={assets.question_icon}
              alt="question-icon"
            />
            {expended ? <p className="pl-2">Help</p> : null}
          </div>
          <div className="flex hover:bg-[#e2e6eb] p-1.5 pr-2 rounded-4xl cursor-pointer text-sm">
            <img
              className="w-5 "
              src={assets.history_icon}
              alt="history-icon"
            />
            {expended ? <p className="pl-2">Activity</p> : null}
          </div>
          <div className="flex hover:bg-[#e2e6eb] p-1.5 pr-2 rounded-4xl cursor-pointer text-sm">
            <img className="w-5" src={assets.setting_icon} alt="setting-icon" />
            {expended ? <p className="pl-2">Setting</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Sidebar;
