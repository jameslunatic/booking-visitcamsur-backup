<?php use App\Http\Controllers\Api\AccommodationPackageController;
use App\Http\Controllers\Api\AccountDeletionController;
use App\Http\Controllers\Api\AmenityController;
use App\Http\Controllers\Api\AppleAuthController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\ArticleSearchController;
use App\Http\Controllers\Api\BatchBookingController;
use App\Http\Controllers\Api\BatchPaymentController;
use App\Http\Controllers\Api\BedTypeController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\ChangePasswordController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\CwcProxyController;
use App\Http\Controllers\Api\DestinationController;
use App\Http\Controllers\Api\ExperienceController;
use App\Http\Controllers\Api\ForgotPasswordController;
use App\Http\Controllers\Api\GoogleAuthController;
use App\Http\Controllers\Api\LikeController;
use App\Http\Controllers\Api\LoginController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\PlaceController;
use App\Http\Controllers\Api\ProfilePictureController;
use App\Http\Controllers\Api\RegistrationController;
use App\Http\Controllers\Api\RegistrationValidationController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\RoomController;
use App\Http\Controllers\Api\RoomTypeController;
use App\Http\Controllers\Api\Scanner\AuthController as ScannerAuthController;
use App\Http\Controllers\Api\Scanner\ScanController as ScannerScanController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\ShareController;
use App\Http\Controllers\Api\TagController;
use App\Http\Controllers\Api\TourPackageController;
use App\Http\Controllers\Api\VideoUploadController;
use App\Http\Controllers\Api\ShuttleBookingController;
use App\Http\Controllers\Api\ShuttleRouteController;
use App\Http\Controllers\Api\ShuttleScheduleController;
use App\Http\Controllers\BannerController;
use App\Http\Controllers\MainBannerController;
use App\Http\Controllers\QrPaymentController;
use App\Http\Controllers\Api\InteractionEventController;
use App\Http\Controllers\Api\EventApiController;
use App\Services\SlackService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
//testing purposes
Route::get('/test', function () {
    return response()->json(['success' => true]);
});
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
// Health check endpoint
Route::get('/health', function () {
    return response()->json([
        'status' => 'healthy',
        'timestamp' => now()->toISOString(),
        'service' => 'Visit CamSur Admin API',
    ]);
});
Route::post('/interactions', [InteractionEventController::class, 'store'])->middleware('throttle:120,1');
// Handle Events related INDEX and Show {id}
Route::get('/events', [EventApiController::class, 'index']);
Route::get('/events/{event}', [EventApiController::class, 'show']);
// General search endpoint
Route::get('/search', [SearchController::class, 'search']);
// Settings API routes (public access for mobile app)
Route::prefix('settings')->group(function () {
    Route::get('/', [SettingController::class, 'index']);
    Route::get('/grouped', [SettingController::class, 'grouped']);
    Route::get('/groups', [SettingController::class, 'groups']);
    Route::get('/app-config', [SettingController::class, 'appConfig']);
    Route::get('/group/{group}', [SettingController::class, 'group']);
    Route::get('/{key}', [SettingController::class, 'show']);
});
// Banner API routes (public access for mobile app)
Route::prefix('banners')->group(function () {
    Route::get('/active', [BannerController::class, 'apiActiveBanners']);
});
// Main Banner API routes (public access for mobile app)
Route::prefix('main-banner')->group(function () {
    Route::get('/', [MainBannerController::class, 'apiActiveBanner']);
});
// Booking API routes - guest accessible endpoints
Route::post('/bookings/calculate-price', [BookingController::class, 'calculatePrice']);
Route::post('/bookings/{bookingReference}/payment-url', [BookingController::class, 'createPaymentUrl']);
Route::post('/bookings', [BookingController::class, 'store']);
// Public booking lookup routes (support guest access with email parameter)
Route::get('/bookings', [BookingController::class, 'index']);
Route::get('/bookings/{bookingReference}', [BookingController::class, 'show']);
Route::middleware('auth:sanctum')
    ->prefix('bookings')
    ->group(function () {
        Route::post('/{bookingReference}/cancel', [BookingController::class, 'cancel']);
    });
Route::post('/batch-bookings', [BatchBookingController::class, 'store']);
Route::post('/batch-bookings/{batchReference}/payment-url', [BatchPaymentController::class, 'createPaymentUrl']);
// QR Payment receipt submission (no auth required)
Route::post('/qr-payment/{referenceNo}/submit-receipt', [QrPaymentController::class, 'submitReceipt']);
// CWC proxy endpoints (proxy to external CWC service)
Route::get('/cwc/menu', [CwcProxyController::class, 'publicMenu']);
Route::get('/cwc/categories', [CwcProxyController::class, 'categories']);
Route::get('/cwc/{path}', [CwcProxyController::class, 'proxyGet'])->where('path', '.*');
Route::post('/cwc/cart/add', [CwcProxyController::class, 'cartAdd']);
Route::post('/cwc/cart/remove', [CwcProxyController::class, 'cartRemove']);
Route::post('/cwc/cart/update', [CwcProxyController::class, 'cartUpdate']);
Route::post('/cwc/place-order', [CwcProxyController::class, 'placeOrder']);
// Batch Booking API routes
Route::middleware('auth:sanctum')
    ->prefix('batch-bookings')
    ->group(function () {
        Route::get('/', [BatchBookingController::class, 'index']);
        Route::get('/stats', [BatchBookingController::class, 'stats']);
        Route::get('/{batchReference}', [BatchBookingController::class, 'show']);
        Route::post('/{batchReference}/confirm', [BatchBookingController::class, 'confirm']);
        Route::post('/{batchReference}/cancel', [BatchBookingController::class, 'cancel']);
        // Batch payment routes
        Route::get('/{batchReference}/payments', [BatchPaymentController::class, 'index']);
        Route::post('/{batchReference}/payments/preview', [BatchPaymentController::class, 'preview']);
        Route::post('/{batchReference}/payments/online', [BatchPaymentController::class, 'initiateOnlinePayment']);
        Route::put('/{batchReference}/payments/{payment}/reallocate', [BatchPaymentController::class, 'reallocate']);
    });
// Batch payment webhook (no auth required)
Route::post('/batch-payments/{paymentReference}/confirm', [BatchPaymentController::class, 'confirmPayment']);
// Payment API routes
Route::middleware('auth:sanctum')
    ->prefix('payments')
    ->group(function () {
        Route::get('/booking/{bookingReference}', [PaymentController::class, 'getBookingPayments']);
        Route::post('/booking/{bookingReference}/cash', [PaymentController::class, 'createCashPayment']);
        Route::post('/booking/{bookingReference}/online', [PaymentController::class, 'initiateOnlinePayment']);
    });
// Payment webhook (no auth required)
Route::post('/payments/webhook', [PaymentController::class, 'handlePaymentWebhook']);
// CamSur Payments API webhook (no auth required) - forwards to standard confirm endpoint
Route::post('/webhooks/camsur-payments', [PaymentController::class, 'handleCamSurPaymentWebhook']);
// Payment confirmation webhook (no auth required) - uses payment reference

// This endpoint is used by both legacy payment gateway and CamSur Payments API
Route::post('/payments/{paymentReference}/confirm', [BookingController::class, 'confirmPayment']);
// Payment support endpoints
Route::get('/payment-methods', [PaymentController::class, 'getPaymentMethods']);
// Public payment status endpoint (no auth required)
Route::get('/payments/{referenceNo}', [PaymentController::class, 'getPaymentStatus']);
// Booking support endpoints
Route::get('/booking-types', [BookingController::class, 'getBookingTypes']);
Route::get('/booking-sources', [BookingController::class, 'getBookingSources']);
Route::get('/booking-statuses', [BookingController::class, 'getBookingStatuses']);
Route::get('/payment-statuses', [BookingController::class, 'getPaymentStatuses']);
Route::get('/bookable/destinations', [BookingController::class, 'getDestinations']);
Route::get('/bookable/tour-packages', [BookingController::class, 'getTourPackages']);
// Room Type API routes
Route::prefix('room-types')->group(function () {
    Route::get('/', [RoomTypeController::class, 'index']);
    Route::get('/available', [RoomTypeController::class, 'available']);
    Route::get('/stats', [RoomTypeController::class, 'stats']);
    Route::get('/{roomType}', [RoomTypeController::class, 'show']);
});
Route::middleware('auth:sanctum')
    ->prefix('room-types')
    ->group(function () {
        Route::post('/', [RoomTypeController::class, 'store']);
        Route::put('/{roomType}', [RoomTypeController::class, 'update']);
        Route::delete('/{roomType}', [RoomTypeController::class, 'destroy']);
    });
// Room API routes
Route::prefix('rooms')->group(function () {
    Route::get('/', [RoomController::class, 'index']);
    Route::get('/{room}', [RoomController::class, 'show']);
});
Route::middleware('auth:sanctum')
    ->prefix('rooms')
    ->group(function () {
        Route::post('/', [RoomController::class, 'store']);
        Route::put('/{room}', [RoomController::class, 'update']);
        Route::delete('/{room}', [RoomController::class, 'destroy']);
    });
// Amenity API routes
Route::prefix('amenities')->group(function () {
    Route::get('/', [AmenityController::class, 'index']);
    Route::get('/{amenity}', [AmenityController::class, 'show']);
});
Route::middleware('auth:sanctum')
    ->prefix('amenities')
    ->group(function () {
        Route::post('/', [AmenityController::class, 'store']);
        Route::put('/{amenity}', [AmenityController::class, 'update']);
        Route::delete('/{amenity}', [AmenityController::class, 'destroy']);
    });
// Bed Type API routes
Route::prefix('bed-types')->group(function () {
    Route::get('/', [BedTypeController::class, 'index']);
    Route::get('/{bedType}', [BedTypeController::class, 'show']);
});
Route::middleware('auth:sanctum')
    ->prefix('bed-types')
    ->group(function () {
        Route::post('/', [BedTypeController::class, 'store']);
        Route::put('/{bedType}', [BedTypeController::class, 'update']);
        Route::delete('/{bedType}', [BedTypeController::class, 'destroy']);
    });
Route::resource('destinations', DestinationController::class);
Route::resource('experiences', ExperienceController::class)->only(['index', 'show']);
Route::get('/experiences/{id}/articles', [ExperienceController::class, 'getMoreArticles']);
// Route::resource('tour-packages', TourPackageController::class)->only(['index', 'show']);
Route::resource('tour-packages', TourPackageController::class)
    ->only(['index', 'show'])
    ->names(['index' => 'api.tour-packages.index', 'show' => 'api.tour-packages.show']);
Route::get('/tour-packages/{tourPackage}/recommended', [TourPackageController::class, 'getRecommended']);
Route::resource('accommodation-packages', AccommodationPackageController::class)->only(['index', 'show']);
// Route::resource('accommodation-packages', AccommodationPackageController::class)

// ->only(['index', 'show'])

// ->names([

// 'index' => 'api.accommodation-packages.index',

// 'show' => 'api.accommodation-packages.show',

// ]);
Route::resource('profile-pictures', ProfilePictureController::class);
// Articles routes with search
Route::get('/articles/search', [ArticleSearchController::class, 'search']);
Route::resource('articles', ArticleController::class);
// Tags API routes
Route::prefix('tags')->group(function () {
    Route::get('/', [TagController::class, 'index']);
    Route::get('/grouped', [TagController::class, 'grouped']);
    Route::get('/types', [TagController::class, 'types']);
    Route::get('/{tag}', [TagController::class, 'show']);
});
Route::post('/tour-packages/upload-video', [VideoUploadController::class, 'upload']);
Route::delete('/tour-packages/upload-video', [VideoUploadController::class, 'delete']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/change-password', [ChangePasswordController::class, 'store']);
});
// Account Deletion API routes
Route::middleware('auth:sanctum')
    ->prefix('account')
    ->group(function () {
        Route::get('/deletion-impact', [AccountDeletionController::class, 'impact']);
        Route::delete('/delete', [AccountDeletionController::class, 'destroy']);
    });
Route::prefix('/registration/validators')->group(function () {
    Route::post('/my-profile', [RegistrationValidationController::class, 'validateMyProfile']);
    Route::post('/my-address', [RegistrationValidationController::class, 'validateMyAddress']);
    Route::post('/my-account', [RegistrationValidationController::class, 'validateMyAccount']);
});
Route::post('/registration', [RegistrationController::class, 'store']);
Route::post('/login', [LoginController::class, 'store']);
Route::post('/google-auth', [GoogleAuthController::class, 'signIn']);
Route::post('/apple-auth', [AppleAuthController::class, 'signIn']);
// Forgot Password API routes
Route::prefix('forgot-password')->group(function () {
    Route::post('/send-otp', [ForgotPasswordController::class, 'sendOtp']);
    Route::post('/verify-otp', [ForgotPasswordController::class, 'verifyOtp']);
    Route::post('/reset-password', [ForgotPasswordController::class, 'resetPassword']);
});
// Like API routes
Route::middleware('auth:sanctum')
    ->prefix('likes')
    ->group(function () {
        Route::post('/toggle', [LikeController::class, 'toggle']);
        Route::get('/user', [LikeController::class, 'userLikes']);
        Route::get('/user/stats', [LikeController::class, 'userLikeStats']);
        Route::get('/user/tour-packages', [LikeController::class, 'userLikedTourPackages']);
        Route::get('/user/articles', [LikeController::class, 'userLikedArticles']);
        Route::get('/user/destinations', [LikeController::class, 'userLikedDestinations']);
        Route::get('/user/accommodation-packages', [LikeController::class, 'userLikedAccommodationPackages']);
        Route::get('/{type}/{id}', [LikeController::class, 'show']);
    });
// Public like endpoints (no auth required)
Route::prefix('likes')->group(function () {
    Route::get('/most-liked', [LikeController::class, 'mostLiked']);
});
// Comment API routes
Route::middleware('auth:sanctum')
    ->prefix('comments')
    ->group(function () {
        Route::post('/', [CommentController::class, 'store']);
        Route::put('/{commentId}', [CommentController::class, 'update']);
        Route::delete('/{commentId}', [CommentController::class, 'destroy']);
        Route::get('/user', [CommentController::class, 'userComments']);
    });
// Public comment endpoints (no auth required)
Route::prefix('comments')->group(function () {
    Route::get('/{type}/{id}', [CommentController::class, 'index']);
});
// Places API routes (public access for dropdown/form data)
Route::prefix('places')->group(function () {
    Route::get('/countries', [PlaceController::class, 'countries']);
    Route::get('/provinces/{countryId}', [PlaceController::class, 'provinces']);
    Route::get('/municipalities/{provinceId}', [PlaceController::class, 'municipalities']);
    Route::get('/barangays/{municipalityId}', [PlaceController::class, 'barangays']);
    Route::get('/search', [PlaceController::class, 'search']);
    Route::get('/hierarchy', [PlaceController::class, 'hierarchy']);
});
// Tour Package Availability API routes (public access for booking system)
Route::prefix('tour-packages/{tourPackage}/availability')->group(function () {
    Route::get('/check', [\App\Http\Controllers\Api\TourAvailabilityController::class, 'checkAvailability']);
    Route::get('/dates', [\App\Http\Controllers\Api\TourAvailabilityController::class, 'getAvailableDates']);
    Route::get('/blackout-dates', [\App\Http\Controllers\Api\TourAvailabilityController::class, 'getBlackoutDates']);
    Route::get('/calendar/{month}', [\App\Http\Controllers\Api\TourAvailabilityController::class, 'getCalendarData']);
    Route::get('/stats', [\App\Http\Controllers\Api\TourAvailabilityController::class, 'getBookingStats']);
    Route::post('/validate-booking', [\App\Http\Controllers\Api\TourAvailabilityController::class, 'validateBooking']);
});
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/reviews', [ReviewController::class, 'store']);
    Route::get('/reviews/me', [ReviewController::class, 'myReviews']);
});
Route::get('/reviews', [ReviewController::class, 'index']);
Route::get('/reviews/{review}', [ReviewController::class, 'show']);
Route::put('/reviews/{review}', [ReviewController::class, 'update']);
Route::delete('/reviews/{review}', [ReviewController::class, 'destroy']);
// Share count API
Route::post('/shares/increment', [ShareController::class, 'increment']);
// Scanner App API routes
Route::prefix('scanner')
    ->name('scanner.')
    ->group(function () {
        // Scanner Authentication (public endpoints)
        Route::post('/login', [ScannerAuthController::class, 'login']);
        Route::post('/logout', [ScannerAuthController::class, 'logout']);
        // Protected scanner routes
        Route::middleware(['auth:sanctum', \App\Http\Middleware\EnsureScannerToken::class])->group(function () {
            Route::get('/profile', [ScannerAuthController::class, 'profile']);
            Route::get('/me', [ScannerAuthController::class, 'profile']);
            Route::post('/scan', [ScannerScanController::class, 'scan']);
            Route::get('/scans/recent', [ScannerScanController::class, 'recent']);
        });
    });
/* Shuttle Related */ Route::prefix('shuttle')
    ->name('shuttle.')
    ->group(function () {
        //Routes request
        Route::apiResource('routes', ShuttleRouteController::class);
        //Schedule request
        Route::apiResource('schedules', ShuttleScheduleController::class);
    });
Route::prefix('shuttle')
    ->name('api.shuttle.')
    ->group(function () {
        Route::get('bookings', [ShuttleBookingController::class, 'index'])->name('bookings.index');
        Route::get('bookings/{shuttleBooking}', [ShuttleBookingController::class, 'show'])->name('bookings.show');
        Route::post('bookings', [ShuttleBookingController::class, 'store'])->name('bookings.store');
        Route::patch('bookings/{shuttleBooking}', [ShuttleBookingController::class, 'update'])->name('bookings.update');
        Route::patch('bookings/{shuttleBooking}/status', [ShuttleBookingController::class, 'updateStatus'])->name(
            'bookings.update-status',
        );
        Route::patch('bookings/{shuttleBooking}/payment', [ShuttleBookingController::class, 'updatePayment'])->name(
            'bookings.update-payment',
        );
        Route::delete('bookings/{shuttleBooking}', [ShuttleBookingController::class, 'destroy'])->name(
            'bookings.destroy',
        );
        // Driver app
        Route::post('board', [ShuttleBookingController::class, 'boardPassenger'])->name('board');
    });
// Public: check seat availability for a route + date
Route::get('shuttle/availability', function (\Illuminate\Http\Request $request) {
    $request->validate(['shuttle_route_id' => 'required|exists:shuttle_routes,id', 'travel_date' => 'required|date']);
    $schedules = \App\Models\ShuttleSchedule::with('route')
        ->where('shuttle_route_id', $request->shuttle_route_id)
        ->where('is_active', true)
        ->orderBy('departure_time')
        ->get()
        ->map(
            fn($s) => [
                'id' => $s->id,
                'departure_time' => $s->departure_time,
                'label' => $s->display_label,
                'available' => $s->availableSeatsForDate($request->travel_date),
                'is_full' => $s->availableSeatsForDate($request->travel_date) === 0,
            ],
        );
    return response()->json(['schedules' => $schedules]);
})->name('shuttle.availability');
