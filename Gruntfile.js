const { option, file } = require("grunt");

module.exports = function(grunt) {
  // Project configuration.
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    // LESS task configuration
    less: {
      development: {
        files: {
          "dev/styles/main.css": "src/styles/main.less"
        }
      },
      production: {
        options: {
          compress: true
        },
        files: {
          "dist/styles/main.min.css": "src/styles/main.less"
        }
      },
    },

    // Watch task configuration
    watch: {
        less: {
          files: ['src/styles/**/*.less'],
          tasks: ['less:development'],
        },
        html: {
          files: ['src/index.html'],
          tasks: ['replace:dev'],
        }
      },
    
    // Replace task configuration
    replace: {
      dev: {
        options: {
          patterns: [
            {
              match: 'ENDERECO-DO-CSS', // String a ser substituída no HTML
              replacement: './styles/main.css' // Caminho para o CSS de desenvolvimento
            },
            {
              match: 'ENDERECO-DO-JS', // String a ser substituída no HTML
              replacement: '../src/scripts/main.js' // Caminho para o JS de desenvolvimento
            }
          ]
        },

        files: [
          {
            expand: true,
            flatten: true,
            src: ['src/index.html'], // Arquivo HTML de origem
            dest: 'dev/' // Destino do arquivo HTML processado
          }
        ]
      },
      dist: {
        options: {
          patterns: [
            {
              match: 'ENDERECO-DO-CSS', // String a ser substituída no HTML
              replacement: './styles/main.min.css' // Caminho para o CSS de desenvolvimento
            },
            {
              match: 'ENDERECO-DO-JS', // String a ser substituída no HTML
              replacement: './scripts/main.min.js' // Caminho para o JS de desenvolvimento
            }
          ]
        },

        files: [
          {
            expand: true,
            flatten: true,
            src: ['prebuild/index.html'], // Arquivo HTML de origem
            dest: 'dist/' // Destino do arquivo HTML processado
          }
        ]
      }
    },
    htmlmin: {
      dist: {
        options: {
          removeComments: true,
          collapseWhitespace: true
        },
        files: {
          'prebuild/index.html': 'src/index.html' // Minifica o HTML processado para produção
        }
      }
    },
    clean: ['prebuild'], // Limpa a pasta de destino antes de gerar os arquivos para produção
    uglify: {
      target: {
        files: {
          'dist/scripts/main.min.js': 'src/scripts/main.js' // Minifica o JavaScript para produção
        }
      }
    },

    // SASS task configuration
    //sass: {
      //dist: {
        //options: {
          //style: 'compressed'
        //},
        //files: {
          //'./testes/testesass/teste2.css': './testes/testesass/teste2.scss'
        //}
      //}
    //},

    // Concurrent task configuration (to run tasks in parallel)
    //concurrent: {
      //target: ['less', 'sass']
    //}
  });

  // Load the plugins that provide the "less" and "sass" tasks.
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-replace'); // serve para substituir o caminho do CSS no HTML
  grunt.loadNpmTasks('grunt-contrib-htmlmin'); // serve para minificar o HTML (opcional)
  grunt.loadNpmTasks('grunt-contrib-clean'); // serve para limpar a pasta de destino antes de gerar os arquivos (opcional)
  grunt.loadNpmTasks('grunt-contrib-uglify'); // serve para minificar o JavaScript (opcional)
  //grunt.loadNpmTasks('grunt-contrib-sass');
  //grunt.loadNpmTasks('grunt-concurrent');

  // Default task(s).
  grunt.registerTask('default', ['watch']);
  grunt.registerTask('build', ['less:production', 'htmlmin:dist', 'replace:dist', 'clean', 'uglify']);
}