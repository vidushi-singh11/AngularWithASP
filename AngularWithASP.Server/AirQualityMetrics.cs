namespace AngularWithASP.Server
{
    public class AirQualityMetrics
    {
        public string City { get; set; } = string.Empty;
        public int Aqi { get; set; }
        public string Status { get; set; } = string.Empty;
        public double Pm25 { get; set; }
        public double Pm10 { get; set; }
        public int Humidity { get; set; }
        public double WindSpeedKmh { get; set; }
        public int UvIndex { get; set; }
        public double VisibilityKm { get; set; }
        public int PressureHpa { get; set; }
        public string Advisory { get; set; } = string.Empty;
        public DateTime UpdatedAt { get; set; }
    }
}
