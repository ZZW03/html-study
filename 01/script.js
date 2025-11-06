// 标签文本加载完成之后
document.addEventListener('DOMContentLoaded', () => {
    // 注册 ScrollTrigger 插件
    gsap.registerPlugin(ScrollTrigger);

    // 启用平滑滚动的同时，保证滚动触发动画能准确响应滚动位置
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    //将Lenis平滑滚动与GSAP的时间线（ticker） 绑定
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    // 关闭延迟补偿
    gsap.ticker.lagSmoothing(0);

    const cardContainers = document.querySelectorAll(".card-container");
    const stickyHeader = document.querySelector(".sticky-header h1");

    let isGapAnimationCompleted = false;
    let isFlipAnimationCompleted = false;

    function initAnimations() {
        // 清除之前的ScrollTrigger实例，防止重复创建
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

        // 创建媒体查询实例
        const mm = gsap.matchMedia();

        // 针对屏幕宽度小于1000px的设备，重置样式
        mm.add("(max-width: 999px)", () => {
            document
                .querySelectorAll(".card, .card-container, .sticky-header h1")
                .forEach(el => el.style = "");
            return {};
        });

        mm.add("(min-width: 1000px)", () => {
            ScrollTrigger.create({
                // class 为 sticky 的元素作为触发器
                trigger: ".sticky",
                // 触发点设置为顶部对齐 /触发条件
                start: "top top",
                // 结束点设置为视口高度的4倍位置
                end: `+=${window.innerHeight * 4}px`,
                // 滚动多少，动画执行多少 0 是毫无延迟/1 是紧随其后
                scrub: 1,
                // 在end之前 不会随意移动
                pin: true,
                // 为了防止pin 突然移动,添加这个有一个等高的占位符
                pinSpacing: true,
                // 滚动滑轮 就会触发这个函数
                onUpdate: (self) => {
                    //self 状态就是滑轮状态
                    const progress = self.progress;
                    
                    //section2 的头部动画运动
                    if (progress > 0.1 && progress <= 0.25) {
                        //将滑动进度映射到0到1之间
                        const headerProgress = gsap.utils.mapRange(0.1,0.25,0,1,progress);
                        //将headerProgress 映射到y轴从40到0的位置
                        const yValue = gsap.utils.mapRange(0, 1, 40, 0, headerProgress); 
                        //将headerProgress 映射到透明度从0到1的位置
                        const opacityValue = gsap.utils.mapRange(0,1,0,1, headerProgress); 
                        gsap.set(stickyHeader, {
                            y: yValue,
                            opacity: opacityValue
                        });
                    }else if (progress <= 0.1) {
                        gsap.set(stickyHeader, {
                            y: 40,
                            opacity: 0
                        });
                    } else if (progress > 0.25) {
                        gsap.set(stickyHeader, {
                            y: 0,
                            opacity: 1
                        });
                    }
                    // 卡片部分缩小width动画        
                    if (progress <= 0.25) {
                        const widthPercentage = gsap.utils.mapRange(0,0.25,75,60,progress);
                        gsap.set(cardContainers, { width: `${widthPercentage}%` });
                    }else {
                        gsap.set(cardContainers, { width: "60%" });
                    }

                    if (progress >= 0.35 && !isGapAnimationCompleted) {
                        gsap.to(cardContainers, {
                            //增加间隔
                            gap: "30px",
                            duration: 0.5,
                            ease: "power3.out",
                        })

                        gsap.to(["#card-1", "#card-2", "#card-3"], {
                            borderRadius: "20px",
                            duration: 0.5,
                            ease: "power3.out",
                        });

                        isGapAnimationCompleted = true;
                    }else if (progress < 0.35 && isGapAnimationCompleted) {
                        gsap.to(cardContainers, {
                            gap: "0px",
                            duration: 0.5,
                            ease: "power3.out"
                        });

                          gsap.to("#card-1", {
                            borderRadius: "20px 0 0 20px",
                            duration: 0.5,
                            ease: "power3.out"
                        });

                        gsap.to("#card-2", {
                            borderRadius: "0px",
                            duration: 0.5,
                            ease: "power3.out"
                        });

                        gsap.to("#card-3", {
                            borderRadius: "0 20px 20px 0",
                            duration: 0.5,
                            ease: "power3.out"
                        });

                        isGapAnimationCompleted = false;
                    }
                    
                    // 翻转动画
                    if (progress >= 0.7 && !isFlipAnimationCompleted) {
                        gsap.to(".card", {
                            rotationY: 180,
                            duration: 0.75,
                            ease: "power3.inOut",
                            // 有间隔
                            stagger: 0.1,
                        });

                        gsap.to(["#card-1", "#card-3"], {
                            //z轴偏移了 所以要修改y轴对齐
                            y: 30,
                            //z轴偏移
                            rotationZ: (i) => [-15, 15][i],
                            duration: 0.75,
                            ease: "power3.inOut",
                        })

                        isFlipAnimationCompleted = true;
                    }//恢复的动画
                    else if (progress < 0.7 && isFlipAnimationCompleted) {

                        gsap.to(".card", {
                            rotationY: 0,
                            duration: 0.75,
                            ease: "power3.inOut",
                            stagger: 0.1,
                        });

                        gsap.to(["#card-1", "#card-3"], {
                            y: 0,
                            rotationZ: 0,
                            duration: 0.75,
                            ease: "power3.inOut",
                        });

                        isFlipAnimationCompleted = false;
                    }
                }
            });
        });
    }

    initAnimations();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            initAnimations();
        }, 200);
    });

});