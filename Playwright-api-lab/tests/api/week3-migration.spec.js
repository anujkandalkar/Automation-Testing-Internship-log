import { test, expect } from '@playwright/test';

// Reusable Schema Sanity Helper (Requirement 4)
function assertBookingSchema(data) {
  expect(data).toHaveProperty('firstname');
  expect(data).toHaveProperty('lastname');
  expect(data).toHaveProperty('totalprice');
  expect(data).toHaveProperty('depositpaid');
  expect(data).toHaveProperty('bookingdates');

  expect(typeof data.firstname).toBe('string');
  expect(typeof data.lastname).toBe('string');
  expect(typeof data.totalprice).toBe('number');
  expect(typeof data.depositpaid).toBe('boolean');
  expect(typeof data.bookingdates).toBe('object');
  expect(typeof data.bookingdates.checkin).toBe('string');
  expect(typeof data.bookingdates.checkout).toBe('string');
}

test.describe.serial('Week-3 Postman Migration: Booking API Suite', () => {
  let authToken;
  let bookingId;
  const dynamicFirstName = `Amit_${Date.now()}`;

  // Requirement 2: Authentication Setup
  test.beforeAll(async ({ request }) => {
    const authRes = await request.post('/auth', {
      data: {
        username: 'admin',
        password: 'password123',
      },
    });
    expect(authRes.status()).toBe(200);

    const authBody = await authRes.json();
    authToken = authBody.token;

    expect(typeof authToken).toBe('string');
    expect(authToken.length).toBeGreaterThan(0);
  });

  // Requirement 3 - Step 1: POST /booking
  test('Step 1: Create a new booking with dynamic data', async ({ request }) => {
    const response = await request.post('/booking', {
      data: {
        firstname: dynamicFirstName,
        lastname: 'Sharma',
        totalprice: 2500,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-12-01',
          checkout: '2026-12-05',
        },
        additionalneeds: 'Breakfast',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();

    expect(body).toHaveProperty('bookingid');
    bookingId = body.bookingid;
  });

  // Requirement 3 - Step 2: GET /booking/:id
  test('Step 2: Fetch newly created booking and validate schema', async ({ request }) => {
    const response = await request.get(`/booking/${bookingId}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    assertBookingSchema(body);

    expect(body).toMatchObject({
      firstname: dynamicFirstName,
      lastname: 'Sharma',
      totalprice: 2500,
    });
  });

  // Requirement 3 - Step 3: PUT /booking/:id
  test('Step 3: Update booking price and checkout date', async ({ request }) => {
    const response = await request.put(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
      data: {
        firstname: dynamicFirstName,
        lastname: 'Sharma',
        totalprice: 3200,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-12-01',
          checkout: '2026-12-10',
        },
        additionalneeds: 'Breakfast',
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    assertBookingSchema(body);

    expect(body.totalprice).toBe(3200);
    expect(body.bookingdates.checkout).toBe('2026-12-10');
  });

  // Requirement 5: Negative Test Case (No Auth Header)
  test('Step 4 (Negative): Reject DELETE without auth token with 403', async ({ request }) => {
    const response = await request.delete(`/booking/${bookingId}`);
    expect(response.status()).toBe(403);
  });

  // Requirement 3 - Step 4: DELETE /booking/:id + 404 Verification
  test('Step 5: Delete booking and verify 404 on subsequent GET', async ({ request }) => {
    const delResponse = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
    });
    expect(delResponse.status()).toBe(201);

    const getResponse = await request.get(`/booking/${bookingId}`);
    expect(getResponse.status()).toBe(404);
  });
});