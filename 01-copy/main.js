document.addEventListener('DOMContentLoaded', () => {
  console.log("Animation started---01"); // 先确认控制台有这个输出，说明函数已执行

  gsap.to(".contain", {
    gap: "10px",
    duration: 1,
    ease: "power3.out",
  });


  
  // 简化动画：只做位移和背景色变化
  gsap.to(".card-back", {
    rotationY: 0, // 目标角度：0度（翻转回来）
    duration: 1, // 翻转时长（可调整）
    ease: "linear", // 匀速翻转，更自然
    // 可选：如果需要同时调整其他属性（如位置、颜色）
    x: 0, 
    backgroundColor: "初始颜色" // 还原初始背景色（如果需要）
  });


   gsap.to(".card-front", {
    rotationY: 180, // 目标角度：0度（翻转回来）
    duration: 1, // 翻转时长（可调整）
    ease: "linear", // 匀速翻转，更自然
    // 可选：如果需要同时调整其他属性（如位置、颜色）
    x: 0, 
    backgroundColor: "初始颜色" // 还原初始背景色（如果需要）
  });


  gsap.to(".card-group-1", {
     y: 50,
    rotationZ: (i) => [-15, 15][i],
    duration: 1,
    ease: "power3.out",
  });

   gsap.to(".card-group-3", {
     y: 50,
    rotationZ: (i) => [15, -15][i],
    duration: 1,
    ease: "power3.out",
  });



});