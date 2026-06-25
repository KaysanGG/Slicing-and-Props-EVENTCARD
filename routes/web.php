<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/events', function () {
    return Inertia::render('EventPage');
});
