import { getUncachableStripeClient } from '../server/stripeClient';

async function createProviderSubscription() {
  try {
    const stripe = await getUncachableStripeClient();

    const existingProducts = await stripe.products.search({
      query: "name:'اشتراك مقدمة خدمة'",
    });

    if (existingProducts.data.length > 0) {
      console.log('Provider subscription product already exists:', existingProducts.data[0].id);
      return;
    }

    const product = await stripe.products.create({
      name: 'اشتراك مقدمة خدمة',
      description: 'اشتراك شهري لمقدمات الخدمة في تطبيق لينك - يتضمن فترة تجريبية مجانية لمدة 3 أشهر',
      metadata: {
        type: 'provider_subscription',
        trial_days: '90',
      },
    });

    console.log('Created product:', product.id);

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: 4900,
      currency: 'sar',
      recurring: {
        interval: 'month',
      },
      metadata: {
        type: 'provider_monthly',
      },
    });

    console.log('Created price:', price.id);
    console.log('Provider subscription setup complete!');
    console.log('Product ID:', product.id);
    console.log('Price ID:', price.id);

  } catch (error) {
    console.error('Error creating subscription:', error);
    throw error;
  }
}

createProviderSubscription();
