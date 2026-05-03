import React from 'react';
import Button from '../ui/Button';

const CTA = () => {
    return (
        <section className="py-20 bg-primary-blue text-white text-center">
            <div className="container-custom">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Optimize Your Solar Plant?</h2>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                    Contact us today for a free consultation or book an appointment online.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button to="/book-appointment" variant="primary" size="lg">
                        Book Appointment
                    </Button>
                    <Button to="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-blue">
                        Contact Support
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
