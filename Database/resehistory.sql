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
-- Table structure for table `resehistory`
--

CREATE TABLE `resehistory` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `car_id` int(11) NOT NULL,
  `status` enum('pending','confirmed','returned','cancelled') CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT 'pending',
  `totalPrice` decimal(10,2) DEFAULT NULL,
  `pickupAt` datetime DEFAULT NULL,
  `returnAt` datetime DEFAULT NULL,
  `createdAt` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `resehistory`
--

INSERT INTO `resehistory` (`id`, `user_id`, `car_id`, `status`, `totalPrice`, `pickupAt`, `returnAt`, `createdAt`) VALUES
(1, 1, 1, 'pending', '32000000.00', NULL, NULL, '2025-10-31 19:59:48.158550'),
(2, 1, 1, 'pending', '32000000.00', NULL, NULL, '2025-10-31 20:00:33.742367'),
(3, 1, 3, 'pending', '34700000.00', NULL, NULL, '2025-10-31 20:00:51.542765'),
(4, 1, 1, 'pending', '32000000.00', NULL, NULL, '2025-10-31 21:36:15.271571'),
(5, 1, 1, 'pending', '32000000.00', NULL, NULL, '2025-10-31 22:01:43.611198'),
(6, 2, 2, 'pending', '99999999.99', NULL, NULL, '2025-11-01 03:10:41.874064'),
(7, 2, 2, 'pending', '99999999.99', NULL, NULL, '2025-11-01 03:11:06.543310'),
(8, 2, 2, 'pending', '99999999.99', NULL, NULL, '2025-11-01 03:33:39.326506'),
(9, 4, 2, 'pending', '99999999.99', NULL, NULL, '2025-11-01 03:38:48.890357');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `resehistory`
--
ALTER TABLE `resehistory`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `resehistory`
--
ALTER TABLE `resehistory`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
