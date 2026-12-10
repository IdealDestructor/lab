import imgBot from "../assets/img-projects/bot.idealx.tech_.png";
import imgOneprompt from "../assets/img-projects/prompt.idealx.tech_.png";
import imgAlgo from "../assets/img-projects/algo.idealx.tech_.png";
import imgVoid from "../assets/img-projects/void.idealx.tech_.png";
import imgSaveToNotion from "../assets/img-projects/notion.idealx.tech_.png";
import imgNeural from "../assets/img-projects/neural.idealx.tech_.png";
export const projects = [
  {
    titulo: "Multi Bot",
    descripcion: "多功能聊天机器人平台，集成多种 AI 模型。",
    imagen: imgBot.src,
    tecnologias: ["AI", "Bot", "Web"],
    demo: "http://bot.idealx.tech",
    codigo: "http://bot.idealx.tech",
  },
  {
    titulo: "One Prompt",
    descripcion:
      "AI 提示词工具，帮助用户优化和管理 AI 对话提示词。",
    imagen: imgOneprompt.src,
    tecnologias: ["AI", "JavaScript", "Web"],
    demo: "https://prompt.idealx.tech/",
    codigo: "https://prompt.idealx.tech/",
    categoria: "frontend",
  },
  {
    titulo: "算法可视化",
    imagen: imgAlgo.src,
    descripcion:
      "算法可视化，展示算法运行过程。",
    tecnologias: ["JavaScript", "Algorithm", "Visualization"],
    demo: "https://algo.idealx.tech/",
    codigo: "https://algo.idealx.tech/",
  },
  {
    titulo: "神经网络可视化",
    imagen: imgNeural.src,
    descripcion:
      "神经网络结构与训练过程的交互式可视化工具，直观理解深度学习原理。",
    tecnologias: ["JavaScript", "AI", "Visualization"],
    demo: "https://neural.idealx.tech/",
    codigo: "https://neural.idealx.tech/",
  },
  {
    titulo: "Void Browser",
    descripcion:
      "自定义起始页，提供简洁高效的浏览体验。",
    imagen: imgVoid.src,
    tecnologias: ["JavaScript", "Browser", "Web"],
    demo: "http://void.idealx.tech",
    codigo: "http://void.idealx.tech",
  },
  {
    titulo: "Save to Notion",
    descripcion:
      "将网页内容保存到Notion。",
    imagen: imgSaveToNotion.src,
    tecnologias: ["Notion", "Web"],
    demo: "https://notion.idealx.tech",
    codigo: "https://notion.idealx.tech",
  },
];
