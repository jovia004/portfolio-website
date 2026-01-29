import 'package:flutter/material.dart';
import 'package:flutter_staggered_animations/flutter_staggered_animations.dart';
import 'package:portfolio/ui/widgets/app_card.dart';
import 'package:portfolio/ui/widgets/slide_in_grid.dart';
import 'package:portfolio/util/constants.dart';
import 'package:portfolio/util/utils.dart';

class TimelinePage extends StatelessWidget {
  const TimelinePage({super.key});

  @override
  Widget build(BuildContext context) {
    final isMobile = Utils.isMobile(context);
    
    final experiences = [
      ('QA Lead', 'Liven Pty Ltd', 'Dec 2024 – Present', 'Lead QA process improvement initiatives, managing and mentoring a team of 2 members. Designed API automation frameworks and developed custom MCP agents.'),
      ('Senior QA Engineer', 'Vaken Technologies Pvt. Ltd.', 'Oct 2020 – Dec 2024', 'Orchestrated all aspects of QA lifecycle for web applications, leading a four-member testing team. Developed Selenium automation scripts.'),
      ('Junior Engineer', 'IVTL Infoview Technologies Pvt. Ltd.', 'May 2019 – Sep 2020', 'Implemented secure backup systems and managed GCP buckets for BFSI clients. Oversaw test planning and defect triaging.'),
      ('Trainee Engineer', 'IVTL Infoview Technologies Pvt. Ltd.', 'Jun 2016 – Apr 2019', 'Analyzed and executed functional test cases for HR/payroll systems. Managed requirement traceability and browser compatibility tests.'),
    ];

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 850.0),
        child: ScrollConfiguration(
          behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
          child: SingleChildScrollView(
            padding: EdgeInsets.symmetric(horizontal: isMobile ? 24.0 : 4.0, vertical: isMobile ? 24.0 : 48.0),
            child: AnimationLimiter(
              child: Column(
                children: [
                  for (int i = 0; i < experiences.length; i++) ...[
                    SlideInGrid(
                      position: i,
                      child: AppCard(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  width: 12.0,
                                  height: 12.0,
                                  decoration: const BoxDecoration(
                                    color: AppColors.primary,
                                    shape: BoxShape.circle,
                                  ),
                                ),
                                const SizedBox(width: 12.0),
                                Expanded(
                                  child: Text(
                                    experiences[i].$1,
                                    style: Styles.headlineMedium1,
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 8.0),
                            Padding(
                              padding: const EdgeInsets.only(left: 24.0),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    experiences[i].$2,
                                    style: Styles.bodyLarge,
                                  ),
                                  const SizedBox(height: 4.0),
                                  Text(
                                    experiences[i].$3,
                                    style: Styles.bodyMedium,
                                  ),
                                  const SizedBox(height: 12.0),
                                  Text(
                                    experiences[i].$4,
                                    style: Styles.bodyMedium.copyWith(height: 1.8),
                                    textAlign: TextAlign.justify,
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                    if (i < experiences.length - 1)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 8.0),
                        child: Container(
                          width: 2.0,
                          height: 24.0,
                          color: AppColors.primary.withValues(alpha: 0.3),
                        ),
                      ),
                  ],
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
