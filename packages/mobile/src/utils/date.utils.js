import moment from 'moment';
import { DateTime } from 'luxon';
export const DateUtils = {
    dayMonthYear(timestamp) {
        const numericTimestamp = typeof timestamp === 'string' ? parseInt(timestamp, 10) : timestamp;
        const dt = DateTime.fromMillis(numericTimestamp);
        let tempMonth = dt.month;
        const month = (tempMonth < 10 ? '0' : '') + tempMonth;
        const day = (dt.day < 10 ? '0' : '') + dt.day;
        const year = dt.year;
        return day + '.' + month + '.' + year;
    },
    yearMonthDay(date) {
        let tempMonth = date.getMonth() + 1;
        const month = (tempMonth < 10 ? '0' : '') + tempMonth;
        const day = (date.getDate() < 10 ? '0' : '') + date.getDate();
        const year = date.getFullYear();
        return year + '.' + month + '.' + day;
    },
    recordingTime(tempTime) {
        const time = tempTime / 1000;
        const minutes = Math.floor((time % 3600) / 60);
        const seconds = Math.floor(time % 60);
        const tSeconds = seconds > 9 ? seconds : `0${seconds}`;
        return `${minutes}:${tSeconds}`;
    },
    describeDate(inputDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset today's time to 00:00:00
        const input = new Date(inputDate);
        input.setHours(0, 0, 0, 0); // Reset input date's time to 00:00:00
        const differenceInTime = today.getTime() - input.getTime();
        const differenceInDays = differenceInTime / (1000 * 3600 * 24);
        if (differenceInDays === 0) {
            return '今日';
        }
        else if (differenceInDays === 1) {
            return '昨日';
        }
        else if (differenceInDays > 1 && differenceInDays <= 7) {
            return '先週';
        }
        else {
            return inputDate.toISOString().split('T')[0]; // Format the date as "YYYY-MM-DD"
        }
    },
    formatDate(dateTime) {
        const month = dateTime.toFormat('M'); // Get the month number
        const day = dateTime.toFormat('d'); // Get the day number
        return `${month}月${day}日`;
    },
    getCurrentMonth(date) {
        // Convert JavaScript Date to Luxon's DateTime
        const dateTime = DateTime.fromJSDate(date);
        return dateTime.toFormat('M') + '月';
    },
    getWeekDateRange(date) {
        // Convert JavaScript Date to Luxon's DateTime
        const dateTime = DateTime.fromJSDate(date);
        // Get the start of the week (Monday) and end of the week (Sunday)
        const startOfWeek = dateTime.startOf('week'); // Luxon starts weeks on Sunday, adjust to Monday
        const endOfWeek = startOfWeek.plus({ days: 6 }); // Add 6 days to get to Sunday
        // Format and return the date range
        return `${this.formatDate(startOfWeek)} ~ ${this.formatDate(endOfWeek)}`;
    },
    getWeeksByMonth(year) {
        const weeksByMonth = {};
        // Helper function to format dates as "MM月DD日"
        const formatDate = (date) => `${date.month}月${date.day}日`;
        // Start from January 1st of the given year
        let currentDate = DateTime.fromObject({ year, month: 1, day: 1 }).startOf('day');
        // Adjust to the first Monday of the year if necessary
        while (currentDate.weekday !== 1) {
            currentDate = currentDate.plus({ days: 1 });
        }
        // Loop through all weeks of the year
        while (currentDate.year === year) {
            const weekStart = currentDate;
            const weekEnd = weekStart.plus({ days: 6 }).endOf('day');
            // Format the week range
            const weekRange = `${formatDate(weekStart)} ~ ${formatDate(weekEnd)}`;
            // Get the month for the start date
            const monthName = `${weekStart.month}月`;
            // Add the week range to the corresponding month in the object
            if (!weeksByMonth[monthName]) {
                weeksByMonth[monthName] = [];
            }
            weeksByMonth[monthName].push(weekRange);
            // Move to the next week
            currentDate = currentDate.plus({ weeks: 1 });
        }
        return weeksByMonth;
    },
    formatTimestampToJapanese(timestamp) {
        const numericTimestamp = typeof timestamp === 'string' ? parseInt(timestamp, 10) : timestamp;
        // Create a DateTime object from the timestamp
        const dt = DateTime.fromMillis(numericTimestamp);
        // Format the date and time in Japanese format
        return dt.toFormat('yyyy年M月d日');
    },
    formatTimestampToJPYear(timestamp) {
        const numericTimestamp = typeof timestamp === 'string' ? parseInt(timestamp, 10) : timestamp;
        // Create a DateTime object from the timestamp
        const dt = DateTime.fromMillis(numericTimestamp);
        // Format the date and time in Japanese format
        return dt.toFormat('yyyy年度');
    },
    formatTimestampToJP(timestamp) {
        const numericTimestamp = typeof timestamp === 'string' ? parseInt(timestamp, 10) : timestamp;
        // Create a DateTime object from the timestamp
        const dt = moment.unix(numericTimestamp);
        const year = dt.year();
        const month = dt.month() + 1;
        const day = dt.date();
        // Format the date and time in Japanese format
        // return dt.format("yyyy年M月d日")
        return `${year}年${month}月${day}日`;
    },
    getNextWeek(date) {
        const result = new Date(date);
        result.setDate(result.getDate() + 7);
        return result;
    },
};
