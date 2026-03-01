const express = require('express');
const router = express.Router();
const https = require('https');
const PaytmChecksum = require('paytmchecksum');
const Order = require('../models/Order');

router.post('/pay', async (req, res) => {
    const { amount, email, orderId } = req.body;

    // Params
    var params = {};
    params['MID'] = process.env.PAYTM_MID;
    params['WEBSITE'] = process.env.PAYTM_WEBSITE;
    params['CHANNEL_ID'] = process.env.PAYTM_CHANNEL_ID;
    params['INDUSTRY_TYPE_ID'] = process.env.PAYTM_INDUSTRY_TYPE_ID;
    params['ORDER_ID'] = orderId;
    params['CUST_ID'] = email;
    params['TXN_AMOUNT'] = amount.toString();
    params['CALLBACK_URL'] = process.env.PAYTM_CALLBACK_URL;

    try {
        const checksum = await PaytmChecksum.generateSignature(params, process.env.PAYTM_MERCHANT_KEY);
        let paytmParams = {
            ...params,
            "CHECKSUMHASH": checksum
        };
        res.json(paytmParams);
    } catch (error) {
        console.log(error);
        res.status(500).send("Error generating checksum");
    }
});

router.post('/callback', async (req, res) => {
    const paytmChecksum = req.body.CHECKSUMHASH;
    delete req.body.CHECKSUMHASH;

    const isVerifySignature = PaytmChecksum.verifySignature(req.body, process.env.PAYTM_MERCHANT_KEY, paytmChecksum);

    if (isVerifySignature) {
        // Payment successful or at least signature valid
        // Check STATUS
        if (req.body.STATUS === 'TXN_SUCCESS') {
            // Update order
            const order = await Order.findById(req.body.ORDERID);
            if (order) {
                order.isPaid = true;
                order.paidAt = Date.now();
                order.paymentResult = {
                    id: req.body.TXNID,
                    status: req.body.STATUS,
                    update_time: req.body.TXNDATE,
                    email_address: req.body.RESPMSG
                };
                await order.save();
            }
            // Redirect to frontend success page
            res.redirect(`http://localhost:5173/payment/success?orderId=${req.body.ORDERID}`);
        } else {
            res.redirect('http://localhost:5173/payment/failure');
        }
    } else {
        console.log("Checksum Mismatch");
        res.status(400).send("Checksum Mismatch");
    }
});

module.exports = router;
