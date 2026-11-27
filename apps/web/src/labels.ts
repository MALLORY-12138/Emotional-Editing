const names: Record<string,string>={Text:"文字",Audio:"音频",Effects:"效果",Filter:"滤镜",Video:"视频","Push in":"缓慢推近","Soft focus":"柔焦",None:"无",Original:"原色",Warm:"暖调",Cool:"冷调",Mono:"黑白",Halo:"辉光",Shadow:"投影",normal:"正常",screen:"滤色",multiply:"正片叠底",difference:"差值"};
export const uiName=(name:string)=>names[name]??name;
