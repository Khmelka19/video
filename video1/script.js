const video = document.querySelector('#video');
const title = document.querySelector('.title');
const highlights = document.querySelectorAll('.frag');
const hide = document.querySelector('.hide');

//video.addEventListener('ended', () => {
    

    highlights.forEach((element/*, index*/) => {
        setTimeout(() => {
            element.classList.add('active');
        }, 18800);
        setTimeout(() => {
            element.classList.add('anim');
        }, 19300);
        setTimeout(() => {
            title.classList.add('show');
        }, 19800);
        setTimeout(() => {
            hide.classList.add('on');
            title.classList.add('active');
            element.classList.remove('active');
        }, 20500);
    });
/*});*/