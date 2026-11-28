jQuery(document).ready(function($) {
    $('#PYTCreateCompany').submit(function(e) {
        e.preventDefault();
        var $inputs = $('#PYTCreateCompany :input');
        var values = {};
        $inputs.each(function() {
            values[this.name] = $(this).val();
        });
        $.ajax({
            type: 'POST',
            url: play_your_talent_ajax_object.ajax_url,
            data: {
                action: 'handle_CreateAccount',
                values
            },
            success: function(response) {
                $('#PYTCreateCompany').html('Din konto er nu oprettet. Du får en mail indenfor et par minutter.');
            },
            error: function(response) {
                $('#PYTCreateCompany').html('Der skete en fejl.');
            }
        });
    });
});
