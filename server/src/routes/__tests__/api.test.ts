import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import express from 'express';
import cors from 'cors';
import { apiRouter } from '../api';

const app = express();
app.use(express.json());
app.use('/api', apiRouter);
app.get('/health', (req, res) => {
  res.json({ status: 'ok', agentsActive: 4 });
});

describe('REST API Integration Tests', () => {
  it('GET /health - should return status ok and 4 active agents', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.agentsActive).toBe(4);
  });

  it('GET /api/stats - should return system stats telemetry', async () => {
    const res = await request(app).get('/api/stats');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('totalLostReports');
    expect(res.body).toHaveProperty('potentialMatchesCount');
  });

  it('GET /api/reports/lost - should return list of lost reports', async () => {
    const res = await request(app).get('/api/reports/lost');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /api/reports/found - should return list of found reports', async () => {
    const res = await request(app).get('/api/reports/found');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('POST /api/reports/lost - should create a lost report with Zod validation', async () => {
    const validReport = {
      title: 'Integration Test Blue Bottle',
      category: 'Water Bottles & Containers',
      description: 'Flask left in cafeteria',
      primaryColor: 'Blue',
      secondaryColors: ['White'],
      brand: 'Hydro Flask',
      locationLost: 'Campus Cafeteria',
      dateLost: '2026-12-10T10:00:00.000Z',
      reporterName: 'Test Student',
      uniqueIdentifiers: ['Test sticker'],
    };

    const res = await request(app).post('/api/reports/lost').send(validReport);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe(validReport.title);
  });

  it('POST /api/reports/lost - should return 400 when missing required fields', async () => {
    const invalidReport = { title: 'No Category' };
    const res = await request(app).post('/api/reports/lost').send(invalidReport);
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('GET /api/investigations/inv-89241 - should return investigation without exposing private details', async () => {
    const res = await request(app).get('/api/investigations/inv-89241');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe('inv-89241');
    expect(res.body.lostReport.privateDetails).toBeUndefined(); // Security check!
  });

  it('POST /api/verification/submit - should process verification answer submission', async () => {
    const payload = {
      investigationId: 'inv-89241',
      answers: { q1: 'NASA meatball sticker' }
    };
    const res = await request(app).post('/api/verification/submit').send(payload);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success');
  });

  it('POST /api/recovery/staff-review - should approve claim and issue pickup pass', async () => {
    const payload = {
      investigationId: 'inv-89241',
      approved: true,
      notes: 'Verified ID',
      staffName: 'Officer Davis'
    };
    const res = await request(app).post('/api/recovery/staff-review').send(payload);
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('READY_FOR_PICKUP');
    expect(res.body.pickupPass).toBeDefined();
  });

  it('POST /api/recovery/confirm-handover - should complete handover when valid passcode is sent', async () => {
    // Get latest pass code
    const getRes = await request(app).get('/api/investigations/inv-89241');
    const passCode = getRes.body.pickupPass.passCode;

    const payload = {
      investigationId: 'inv-89241',
      passCode,
      staffNotes: 'Handed over'
    };
    const res = await request(app).post('/api/recovery/confirm-handover').send(payload);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('POST /api/demo/reset - should reset demo state back to seeded initial dataset', async () => {
    const res = await request(app).post('/api/demo/reset');
    expect(res.status).toBe(200);
    expect(res.body.investigation.id).toBe('inv-89241');
  });
});
