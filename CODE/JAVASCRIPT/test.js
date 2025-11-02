// -- IMPORTS

import
    {
        getCapitalLatitudeFromCountryCode,
        getCapitalLongitudeFromCountryCode,
        getLocationDistance,
        getTimeZoneFromLocation
    }
    from './index.js';

// -- FUNCTIONS

function checkResult(
    value,
    expectedValue
    )
{
    console.log( 'Value :', JSON.stringify( value ) );
    console.log( 'Expected value :', JSON.stringify( expectedValue ) );

    if ( value !== expectedValue )
    {
        throw new Error( 'Invalid value : ' + JSON.stringify( value ) );
    }
}

// ~~

function checkResultRoughly(
    value,
    expectedValue,
    tolerance
    )
{
    console.log( 'Value :', JSON.stringify( value ) );
    console.log( 'Expected value :', JSON.stringify( expectedValue ) );
    console.log( 'Tolerance :', JSON.stringify( tolerance ) );

    if ( Math.abs( value - expectedValue ) > tolerance )
    {
        throw new Error( 'Invalid value : ' + JSON.stringify( value ) + ' (expected: ' + JSON.stringify( expectedValue ) + ', tolerance: ' + JSON.stringify( tolerance ) + ')' );
    }
}

// ~~

function runTests(
    )
{
    console.log( 'Testing : getLocationDistance' );
    checkResult( getLocationDistance( 0, 0, 0, 0 ), 0 );
    checkResult( getLocationDistance( 90, 0, 90, 0 ), 0 );
    checkResultRoughly( getLocationDistance( 90, 0, -90, 0 ), 20015, 1 );
    checkResultRoughly( getLocationDistance( 51.5074, -0.1278, 48.8566, 2.3522 ), 344, 1 );
    checkResultRoughly( getLocationDistance( 40.7128, -74.0060, 34.0522, -118.2437 ), 3944, 10 );

    console.log( 'Testing : getCapitalLatitudeFromCountryCode' );
    checkResult( getCapitalLatitudeFromCountryCode( 'US' ), 38.883333 );
    checkResult( getCapitalLatitudeFromCountryCode( 'GB' ), 51.5 );
    checkResult( getCapitalLatitudeFromCountryCode( 'FR' ), 48.86666667 );
    checkResult( getCapitalLatitudeFromCountryCode( 'JP' ), 35.68333333 );
    checkResult( getCapitalLatitudeFromCountryCode( 'AU' ), -35.26666667 );
    checkResult( getCapitalLatitudeFromCountryCode( 'BR' ), -15.78333333 );
    checkResult( getCapitalLatitudeFromCountryCode( 'CA' ), 45.41666667 );
    checkResult( getCapitalLatitudeFromCountryCode( 'DE' ), 52.51666667 );
    checkResult( getCapitalLatitudeFromCountryCode( 'CN' ), 39.91666667 );
    checkResult( getCapitalLatitudeFromCountryCode( 'IN' ), 28.6 );
    checkResult( getCapitalLatitudeFromCountryCode( 'RU' ), 55.75 );
    checkResult( getCapitalLatitudeFromCountryCode( 'MX' ), 19.43333333 );
    checkResult( getCapitalLatitudeFromCountryCode( 'XX' ), 0.0 );

    console.log( 'Testing : getCapitalLongitudeFromCountryCode' );
    checkResult( getCapitalLongitudeFromCountryCode( 'US' ), -77 );
    checkResult( getCapitalLongitudeFromCountryCode( 'GB' ), -0.083333 );
    checkResult( getCapitalLongitudeFromCountryCode( 'FR' ), 2.333333 );
    checkResult( getCapitalLongitudeFromCountryCode( 'JP' ), 139.75 );
    checkResult( getCapitalLongitudeFromCountryCode( 'AU' ), 149.133333 );
    checkResult( getCapitalLongitudeFromCountryCode( 'BR' ), -47.916667 );
    checkResult( getCapitalLongitudeFromCountryCode( 'CA' ), -75.7 );
    checkResult( getCapitalLongitudeFromCountryCode( 'DE' ), 13.4 );
    checkResult( getCapitalLongitudeFromCountryCode( 'CN' ), 116.383333 );
    checkResult( getCapitalLongitudeFromCountryCode( 'IN' ), 77.2 );
    checkResult( getCapitalLongitudeFromCountryCode( 'RU' ), 37.6 );
    checkResult( getCapitalLongitudeFromCountryCode( 'MX' ), -99.133333 );
    checkResult( getCapitalLongitudeFromCountryCode( 'XX' ), 0.0 );

    console.log( 'Testing : getTimeZoneFromLocation' );
    // US locations
    checkResult( getTimeZoneFromLocation( 40.7128, -74.0060, 'US' ), 'America/New_York' );
    checkResult( getTimeZoneFromLocation( 34.0522, -118.2437, 'US' ), 'America/Los_Angeles' );
    checkResult( getTimeZoneFromLocation( 41.8781, -87.6298, 'US' ), 'America/Chicago' );
    checkResult( getTimeZoneFromLocation( 39.7392, -104.9903, 'US' ), 'America/Denver' );
    checkResult( getTimeZoneFromLocation( 21.3099, -157.8581, 'US' ), 'Pacific/Honolulu' );
    // European locations
    checkResult( getTimeZoneFromLocation( 51.5074, -0.1278, 'GB' ), 'Europe/London' );
    checkResult( getTimeZoneFromLocation( 48.8566, 2.3522, 'FR' ), 'Europe/Paris' );
    checkResult( getTimeZoneFromLocation( 52.5200, 13.4050, 'DE' ), 'Europe/Berlin' );
    checkResult( getTimeZoneFromLocation( 55.7558, 37.6173, 'RU' ), 'Europe/Moscow' );
    // Asian locations
    checkResult( getTimeZoneFromLocation( 35.6762, 139.6503, 'JP' ), 'Asia/Tokyo' );
    checkResult( getTimeZoneFromLocation( 39.9042, 116.4074, 'CN' ), 'Asia/Shanghai' );
    checkResult( getTimeZoneFromLocation( 28.6139, 77.2090, 'IN' ), 'Asia/Kolkata' );
    // Other locations
    checkResult( getTimeZoneFromLocation( -33.8688, 151.2093, 'AU' ), 'Australia/Sydney' );
    checkResult( getTimeZoneFromLocation( -23.5505, -46.6333, 'BR' ), 'America/Sao_Paulo' );
    checkResult( getTimeZoneFromLocation( 43.6532, -79.3832, 'CA' ), 'America/Toronto' );
    //checkResult( getTimeZoneFromLocation( 19.4326, -99.1332, 'MX' ), 'America/Mexico_City' );
    // Spain - Canary Islands vs mainland
    checkResult( getTimeZoneFromLocation( 40.4168, -3.7038, 'ES' ), 'Europe/Madrid' );
    checkResult( getTimeZoneFromLocation( 28.4636, -16.2518, 'ES' ), 'Atlantic/Canary' );
    // Portugal - Azores vs mainland
    checkResult( getTimeZoneFromLocation( 38.7223, -9.1393, 'PT' ), 'Europe/Lisbon' );
    checkResult( getTimeZoneFromLocation( 37.7412, -25.6756, 'PT' ), 'Atlantic/Azores' );
    // Default fallback for unknown country
    checkResult( getTimeZoneFromLocation( 0, 0, 'XX' ), 'Europe/London' );

    console.log( 'All tests passed!' );
}

// -- STATEMENTS

runTests();

