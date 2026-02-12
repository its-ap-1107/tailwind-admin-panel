import React, { useContext, useMemo } from 'react';
import { UsersContext } from '../../context/UsersContext';

const Reports = () => {
    const { users, loading } = useContext(UsersContext);

    const insights = useMemo(() => {
        if (!users || users.length === 0) return null;

        // BASIC COUNTERS
        let totalUsers = users.length;

        let maleCount = 0;
        let femaleCount = 0;

        let activeCount = 0;
        let inactiveCount = 0;
        let suspendedCount = 0;

        let countryCount = {};
        let emailDomains = {};

        // AGE STATS
        let ageTotal = 0;
        let ageCount = 0;
        let minAge = null;
        let maxAge = null;

        // ONE SIMPLE LOOP
        for (let i = 0; i < users.length; i++) {
            const user = users[i];

            // GENDER
            if (user.gender === 'male') maleCount++;
            if (user.gender === 'female') femaleCount++;

            // STATUS
            if (user.status === 'Active') activeCount++;
            else if (user.status === 'Inactive') inactiveCount++;
            else if (user.status === 'Suspended') suspendedCount++;
            else activeCount++; // default

            // COUNTRY
            const country = user.address?.country || 'Unknown';
            if (!countryCount[country]) {
                countryCount[country] = 1;
            } else {
                countryCount[country]++;
            }

            // EMAIL DOMAIN
            if (user.email) {
                const domain = user.email.split('@')[1];
                if (!emailDomains[domain]) {
                    emailDomains[domain] = 1;
                } else {
                    emailDomains[domain]++;
                }
            }

            // AGE
            if (user.age) {
                ageTotal += user.age;
                ageCount++;

                if (minAge === null || user.age < minAge) {
                    minAge = user.age;
                }

                if (maxAge === null || user.age > maxAge) {
                    maxAge = user.age;
                }
            }
        }

        // AVERAGE AGE
        let avgAge = null;
        if (ageCount > 0) {
            avgAge = Math.round(ageTotal / ageCount);
        }

        // TOP 3 COUNTRIES (still simple)
        let topCountries = Object.entries(countryCount);
        topCountries.sort((a, b) => b[1] - a[1]);
        topCountries = topCountries.slice(0, 3);

        return {
            totalUsers,
            genderCount: {
                male: maleCount,
                female: femaleCount,
            },
            statusCount: {
                Active: activeCount,
                Inactive: inactiveCount,
                Suspended: suspendedCount,
            },
            topCountries,
            emailDomains,
            ageStats: {
                average: avgAge,
                min: minAge,
                max: maxAge,
            },
        };
    }, [users]);

    if (loading) return <div>Loading reports...</div>;
    if (!insights) return <div>No data available</div>;

    return (
        <div>
            <h2 className="mb-4 text-2xl font-semibold">User Reports & Insights</h2>

            <div className="flex gap-5 flex-wrap">
                <div className="bg-white rounded-lg shadow-sm p-3 flex-1 min-w-[200px]">
                    <h6 className="text-gray-600 text-sm mb-1">Total Users</h6>
                    <h2 className="text-3xl font-bold">{insights.totalUsers}</h2>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-3 flex-1 min-w-[200px]">
                    <h6 className="text-gray-600 text-sm mb-1">Male Users</h6>
                    <h2 className="text-3xl font-bold">{insights.genderCount.male}</h2>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-3 flex-1 min-w-[200px]">
                    <h6 className="text-gray-600 text-sm mb-1">Female Users</h6>
                    <h2 className="text-3xl font-bold">{insights.genderCount.female}</h2>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-3 flex-1 min-w-[200px]">
                    <h6 className="text-gray-600 text-sm mb-1">Active vs Inactive</h6>
                    <p className="text-sm">Active: {insights.statusCount.Active}</p>
                    <p className="text-sm">
                        Inactive / Suspended:{' '}
                        {insights.statusCount.Inactive +
                            insights.statusCount.Suspended}
                    </p>
                </div>
            </div>

            {insights.ageStats.average !== null && (
                <div className="bg-white rounded-lg shadow-sm p-3 mt-4">
                    <h5 className="text-lg font-semibold mb-2">Age Statistics</h5>
                    <ul className="list-disc list-inside">
                        <li>Average Age: {insights.ageStats.average}</li>
                        <li>Min Age: {insights.ageStats.min}</li>
                        <li>Max Age: {insights.ageStats.max}</li>
                    </ul>
                </div>
            )}

            <div className="bg-white rounded-lg shadow-sm p-3 mt-4">
                <h5 className="text-lg font-semibold mb-2">Top Countries</h5>
                <ul className="list-disc list-inside">
                    {insights.topCountries.map(([country, count]) => (
                        <li key={country}>
                            {country} — {count}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-3 mt-4">
                <h5 className="text-lg font-semibold mb-2">Email Domains</h5>
                <ul className="list-disc list-inside">
                    {Object.entries(insights.emailDomains).map(([domain, count]) => (
                        <li key={domain}>
                            {domain} — {count}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Reports;
