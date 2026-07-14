import imgBot from "../assets/img-projects/bot.idealx.top_.png";
import imgOneprompt from "../assets/img-projects/prompt.idealx.top_.png";
import imgAlgo from "../assets/img-projects/algo.idealx.top_.png";
import imgVoid from "../assets/img-projects/void.idealx.top_.png";
import imgSaveToNotion from "../assets/img-projects/notion.idealx.top_.png";
import imgNeural from "../assets/img-projects/neural.idealx.top_.png";
export const projects = [
  {
    titulo: "Multi Bot",
    descripcion: "多功能聊天机器人平台，集成多种 AI 模型。",
    imagen: imgBot.src,
    tecnologias: ["AI", "Bot", "Web"],
    demo: "http://bot.idealx.top",
    codigo: "http://bot.idealx.top",
  },
  {
    titulo: "One Prompt",
    descripcion:
      "AI 提示词工具，帮助用户优化和管理 AI 对话提示词。",
    imagen: imgOneprompt.src,
    tecnologias: ["AI", "JavaScript", "Web"],
    demo: "https://prompt.idealx.top/",
    codigo: "https://prompt.idealx.top/",
    categoria: "frontend",
  },
  {
    titulo: "算法可视化",
    imagen: imgAlgo.src,
    descripcion:
      "算法可视化，展示算法运行过程。",
    tecnologias: ["JavaScript", "Algorithm", "Visualization"],
    demo: "https://algo.idealx.top/",
    codigo: "https://algo.idealx.top/",
  },
  {
    titulo: "神经网络可视化",
    imagen: imgNeural.src,
    descripcion:
      "神经网络结构与训练过程的交互式可视化工具，直观理解深度学习原理。",
    tecnologias: ["JavaScript", "AI", "Visualization"],
    demo: "https://neural.idealx.top/",
    codigo: "https://neural.idealx.top/",
  },
  {
    titulo: "Void Browser",
    descripcion:
      "自定义起始页，提供简洁高效的浏览体验。",
    imagen: imgVoid.src,
    tecnologias: ["JavaScript", "Browser", "Web"],
    demo: "http://void.idealx.top",
    codigo: "http://void.idealx.top",
  },
  {
    titulo: "Save to Notion",
    descripcion:
      "将网页内容保存到Notion。",
    imagen: imgSaveToNotion.src,
    tecnologias: ["Notion", "Web"],
    demo: "https://notion.idealx.top",
    codigo: "https://notion.idealx.top",
  },
];
