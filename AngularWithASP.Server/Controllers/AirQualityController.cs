using Microsoft.AspNetCore.Mvc;

namespace AngularWithASP.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AirQualityController : ControllerBase
    {
        private static readonly string[] DefaultCities =
        [
            "Bengaluru", "Mumbai", "New Delhi", "London", "New York", "Tokyo"
        ];

        [HttpGet]
        public ActionResult<IEnumerable<AirQualityMetrics>> GetAll([FromQuery] string? city = null)
        {
            var targets = string.IsNullOrWhiteSpace(city)
                ? DefaultCities
                : [city.Trim()];

            var results = targets.Select(BuildMetrics).ToArray();
            return Ok(results);
        }

        private static AirQualityMetrics BuildMetrics(string city)
        {
            var aqi = Random.Shared.Next(18, 220);
            var (status, advisory) = aqi switch
            {
                <= 50 => ("Good", "Air quality is satisfactory. Great day for outdoor activities."),
                <= 100 => ("Moderate", "Acceptable air quality. Sensitive groups should limit prolonged outdoor exertion."),
                <= 150 => ("Sensitive", "Unhealthy for sensitive groups. Consider reducing intense outdoor exercise."),
                _ => ("Poor", "Limit outdoor exposure and keep indoor spaces well ventilated.")
            };

            return new AirQualityMetrics
            {
                City = city,
                Aqi = aqi,
                Status = status,
                Pm25 = Math.Round(Random.Shared.NextDouble() * 85 + 4, 1),
                Pm10 = Math.Round(Random.Shared.NextDouble() * 140 + 10, 1),
                Humidity = Random.Shared.Next(28, 92),
                WindSpeedKmh = Math.Round(Random.Shared.NextDouble() * 28 + 3, 1),
                UvIndex = Random.Shared.Next(0, 11),
                VisibilityKm = Math.Round(Random.Shared.NextDouble() * 12 + 3, 1),
                PressureHpa = Random.Shared.Next(998, 1026),
                Advisory = advisory,
                UpdatedAt = DateTime.UtcNow
            };
        }
    }
}
