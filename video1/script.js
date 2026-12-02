const video = document.querySelector('#video');
const title = document.querySelector('.title');
const highlights = document.querySelectorAll('.frag');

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
            title.classList.add('active');
        }, 21200);
    });
/*});*/