'use strict';
{
$(function(){
    $('.openBtn').on('click', function(){
        $('.nav__inner, .nav__content').toggleClass('active');
    });

    $('.closeBtn').on('click', function(){
        $('.nav__inner, .nav__content').removeClass('active');
    });

    $('.link__btn').on('click', function(){
        $('.nav__inner, .nav__content').removeClass('active');
    });
});


}