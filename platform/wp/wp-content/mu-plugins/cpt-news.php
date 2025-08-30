<?php
/**
 * Plugin Name: Custom Post Types + GraphQL Extensions
 */

// ----------------------------
// Register CPT "news"
// ----------------------------
add_action('init', function() {
  register_post_type('news', [
    'label' => 'News',
    'public' => true,
    'show_in_rest' => true,
    'show_in_graphql' => true,
    'graphql_single_name' => 'News',
    'graphql_plural_name' => 'allNews',
    'supports' => ['title','editor','thumbnail','custom-fields'],
  ]);
});

// ----------------------------
// Add custom GraphQL field
// ----------------------------
add_action('graphql_register_types', function() {
  register_graphql_field('News', 'brandOverride', [
    'type' => 'String',
    'description' => 'Brand-specific override key',
    'resolve' => function($post) {
      return get_post_meta($post->ID, 'brand_override', true);
    }
  ]);
});

// ----------------------------
// Register ACF fields in PHP
// ----------------------------
if( function_exists('acf_add_local_field_group') ) {
  acf_add_local_field_group(array(
    'key' => 'group_news_fields',
    'title' => 'News Fields',
    'fields' => array(
      array(
        'key' => 'field_news_subtitle',
        'label' => 'Subtitle',
        'name' => 'subtitle',
        'type' => 'text',
      ),
      array(
        'key' => 'field_news_cta_link',
        'label' => 'CTA Link',
        'name' => 'cta_link',
        'type' => 'url',
      ),
      array(
        'key' => 'field_news_highlight_image',
        'label' => 'Highlight Image',
        'name' => 'highlight_image',
        'type' => 'image',
        'return_format' => 'array',
      ),
    ),
    'location' => array(
      array(
        array(
          'param' => 'post_type',
          'operator' => '==',
          'value' => 'news',
        ),
      ),
    ),
    'show_in_graphql' => 1,
    'graphql_field_name' => 'newsFields',
  ));
}

// ----------------------------
// WP-CLI: brand import command
// ----------------------------
if (defined('WP_CLI') && WP_CLI) {
  class Brand_Import_Command {
    /**
     * Import News posts from a JSON file.
     *
     * ## OPTIONS
     *
     * <file>
     * : Path to JSON file
     *
     * [--brand=<brand>]
     * : Brand override value
     *
     * ## EXAMPLES
     *
     * wp brand import ./data/news.json --brand=demo
     */
    public function import($args, $assoc_args) {
      list($file) = $args;
      $brand = $assoc_args['brand'] ?? 'default';

      if (!file_exists($file)) {
        WP_CLI::error("File not found: $file");
      }

      $json = file_get_contents($file);
      $items = json_decode($json, true);

      if (!$items || !is_array($items)) {
        WP_CLI::error("Invalid JSON.");
      }

      foreach ($items as $item) {
        $post_id = wp_insert_post([
          'post_type'    => 'news',
          'post_status'  => 'publish',
          'post_title'   => $item['title'] ?? 'Untitled',
          'post_content' => $item['content'] ?? '',
          'post_name'    => sanitize_title($item['slug'] ?? uniqid('news-')),
        ]);

        if (is_wp_error($post_id)) {
          WP_CLI::warning("Failed to insert: " . $item['title']);
          continue;
        }

        update_post_meta($post_id, 'brand_override', $brand);

        WP_CLI::success("Imported: {$item['title']} (ID $post_id)");
      }
    }
  }

  WP_CLI::add_command('brand import', 'Brand_Import_Command');
}