-- phpMyAdmin SQL Dump
-- version 4.9.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Oct 31, 2025 at 08:58 PM
-- Server version: 8.0.17
-- PHP Version: 7.3.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `autoshop`
--

-- --------------------------------------------------------

--
-- Table structure for table `car`
--

CREATE TABLE `car` (
  `id` int(11) NOT NULL,
  `model` varchar(100) NOT NULL,
  `brand` varchar(100) NOT NULL,
  `price` decimal(10,0) NOT NULL,
  `description` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `image` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `car`
--

INSERT INTO `car` (`id`, `model`, `brand`, `price`, `description`, `image`) VALUES
(1, '750S', 'McLaren', '32000000', 'The 750S takes the McLaren ethos to a new apex. True to its DNA, it\'s the next-level supercar. Surpassing the benchmarks for performance, engagement and purity of response.\r\n\r\nDefined by the relentless pursuit of lightness. Shaped by an innovation and expertise forged and honed in Formula 1™. The 750S is the living, breathing proof that – at McLaren – progress is never over. Every 1/100th of a second and each millimetre counts. Every limit is tested and surpassed.\r\n\r\nThe lightest and most powerful series production McLaren supercar ever. Delivering a stunning breadth of abilities that allows no compromise. The latest class-leading supercar from a bloodline with a 60-year history.', 'https://mclaren.scene7.com/is/image/mclaren/mclaren_automotive_750s_front_right_profile:crop-2x1?fmt=png-alpha&wid=1940&hei=970'),
(2, 'Elva', 'McLaren', '200000000', 'A car that needs no destination. Or racetrack. A powerful roadster supercar created to deliver nothing but the purest possible driving experience. Uncompromised pleasure. The McLaren Elva… born to heighten every sense and build the closest connection between driver, car and the elements. Impossibly light. Intoxicatingly powerful. Split-second agility. \r\n\r\nThe McLaren Elva pushes our daring design language forward. And proudly embraces the principles set down by Bruce McLaren\'s original race conquering open top sports cars of the 1960s – the M1A, M1B and M1C. Just like our latest Ultimate Series, the original road-going \'Elvas\' were lightweight, open-roofed, mid-engined, powerful roadsters… and single-mindedly created to deliver a driving experience of exhilarating purity.', 'https://mclaren.scene7.com/is/image/mclaren/Elva-Front-Shot-2-1:crop-2x1?wid=1940&hei=970'),
(3, 'McLaren', 'Senna', '34700000', 'Inspired by McLaren\'s greatest driver and F1 icon Ayrton Senna: A limited edition track car, that could legally be used on the road and set the fastest lap times. Every last detail of the McLaren Senna was dedicated to releasing the driver\'s absolute best.\n\nAnnounced in late 2017, the limited production hand-built cars were already sold out as soon as it was unveiled.\n\nInnovative active aerodynamics were developed to generate extreme levels of downforce. The Senna was also the lightest vehicle built since the legendary F1. With our most powerful road car engine at the time. The resulting power-to-weight-ratio was staggering: 668PS per tonne. In a ferociously responsive car that even surpassed the ground breaking P1™ GTR for pure engagement. Here was another new benchmark. For the lucky few.', 'https://s.isanook.com/au/0/ud/12/61401/200.jpg?ip/crop/w1200h700/q80/webp'),
(4, 'Porsche', '911 Carrera Cabriolet', '20000000', 'Crucial to the unique 911 driving experience: the optimal set-up. This includes new engine mountings, a completely revised chassis and even wider wheels to transform the increased power output into breathtaking dynamics.', 'https://www.thecarexpert.co.uk/wp-content/uploads/2019/04/PCGB25_0177_fine-1920x960.jpg'),
(5, 'Cayenne Turbo E-Hybrid Coupé', 'Porsche', '15990000', 'The engine and electric motor in the Cayenne E-Hybrid models powerfully demonstrate the fact that a high-performance team is much more than just the sum of its parts. The impressive drive concept combines balanced dynamics, high efficiency and exceptional driving pleasure.', 'https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXuBuNXdMGF4tl3U0%25z8rMHIspMBvMZq6G5OtgSv31nBJaA4qh4NSEGewirQ91wRmWBi2dN7gVdc0ALUlhDflu1spAnPqsQiZJyNO7MctBvonm4f8dXFyziPED6u6cIN9nReRH6o4y7z7f3F%25vUqE8PuWXsOBQiZJyNlI9ctBvof54f8dXFYSIPED6ukdWN9nReAAVo4y7zQLfF%25vUqYo7uWXsO5XJeV6iTJ88zhp4NdTxf4KxJhMuYxNmOcuLAlWRDdV2O'),
(6, 'revuelto', 'Lamborghini', '47490000', 'With the Revuelto, Lamborghini has established a new benchmark in performance, on-board technology, and driving pleasure. The ultimate thrill provided by the Revuelto is reached thanks to a powertrain that delivers 1015 CV total, combining the power of a brand-new 12-cylinder internal combustion engine with three high-density electric motors and a groundbreaking transversal dual clutch e-gearbox. The power of hybridization is harnessed to take performance and driving emotions to an unprecedented level.', 'https://www.carwizard.co.th/wp-content/uploads/2023/04/1100-Lamborghini-Revuelto-0011.jpg'),
(7, 'Vantage S', 'Aston Martin', '21900000', 'More edge. More dominance. More thrill. Vantage S stands at the peak of Aston Martin performance. Raw, agile, and unrelenting. Bold aero features from bonnet blades to a full-width decklid spoiler amplify the aggressive stance. Beneath the sculpted skin, a hand-built 4.0-litre twin-turbo V8 unleashes 680PS* and 800Nm. Solid-mounted subframe, a suite of lightweighting options and enhanced damper technology sharpen every response. The S badge is more than a mark – it\'s a dare.\n\nVantage S. The edge. Sharpened.', 'https://www.astonmartin.com/-/media/models---vantage-s/final/vantage-s-hero-desktop-final.jpg?mw=1920&rev=45728a2770aa41b0a10a9540e78c6530&extension=webp&hash=750D1CB3B71C4274B4D432CF7316C673'),
(8, 'DB5', 'Aston Martin', '30000000', 'Often billed as the “most famous car in the world”, James Bond’s gadget laden Silver Birch DB5 in Goldfinger became many a schoolboy’s dream. Regarded by many as the most beautiful Aston Martin produced, DB5 shares many similar traits to DB4. However, DB5’s most substantial change occurred under the bonnet.', 'https://www.astonmartin.com/-/media/aston-martin/images/heritage/past-models/db5/jpg-medium-db5-0570bf0eb9cf8b697fbc60ff64000f1b3f.jpg?mw=1920&rev=f3953a8c25904905be8105baadd80aac&extension=webp&hash=630C30AE99E8D481FB25DDA3D2D5B965'),
(9, 'GTR', 'Nissan', '10700000', '0-60 number. it\'s built on obsessive attention to detail and a radical belief that a true supercar delivers performance in real-world conditions for anyone, anywhere, anytime. Perfectly refined yet brilliantly capable, in the right hands it can turn the automotive world on its head . The new Nissan GT - R : The ULTIMATE EVERYDAY SUPERCAR.', 'https://www-asia.nissan-cdn.net/content/dam/Nissan/th/vehicles/VLP/gt-r/bnr_GTR.png'),
(10, 'Skyline R34 GTR', 'Nissan', '16900000', '0-60 mph time of around 4.8-5 seconds, a top speed of 165 mph, and a weight of approximately 1,560 kg (3,439 lbs).', 'https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1623659943597-QKMUYAJ490RA1BCEOXY5/art-mg-nissanr34gtr14.jpg');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `car`
--
ALTER TABLE `car`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `car`
--
ALTER TABLE `car`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
